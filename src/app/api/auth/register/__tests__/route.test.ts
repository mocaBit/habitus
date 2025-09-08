import { describe, it, expect, beforeEach, vi } from 'vitest'
import { POST } from '../route'
import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'

// Mock dependencies
vi.mock('@/lib/prisma', () => ({
  prisma: {
    user: {
      findUnique: vi.fn(),
      create: vi.fn(),
    },
  },
}))

vi.mock('bcryptjs', () => ({
  default: {
    hash: vi.fn(),
  },
}))

const mockPrisma = prisma as any
const mockBcrypt = bcrypt as any

describe('/api/auth/register', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should create a new user successfully', async () => {
    const requestBody = {
      name: 'Test User',
      email: 'test@example.com',
      password: 'password123',
    }

    mockPrisma.user.findUnique.mockResolvedValue(null) // User doesn't exist
    mockBcrypt.hash.mockResolvedValue('hashedpassword123')
    mockPrisma.user.create.mockResolvedValue({
      id: '1',
      name: 'Test User',
      email: 'test@example.com',
      role: 'USER',
      createdAt: new Date(),
    })

    const request = new NextRequest('http://localhost:3000/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(requestBody),
      headers: {
        'Content-Type': 'application/json',
      },
    })

    const response = await POST(request)
    const data = await response.json()

    expect(response.status).toBe(201)
    expect(data.message).toBe('Usuario creado exitosamente')
    expect(data.user).toMatchObject({
      id: '1',
      name: 'Test User',
      email: 'test@example.com',
      role: 'USER',
    })
    expect(data.user.createdAt).toBeDefined()

    expect(mockPrisma.user.findUnique).toHaveBeenCalledWith({
      where: { email: 'test@example.com' }
    })
    expect(mockBcrypt.hash).toHaveBeenCalledWith('password123', 12)
    expect(mockPrisma.user.create).toHaveBeenCalledWith({
      data: {
        name: 'Test User',
        email: 'test@example.com',
        password: 'hashedpassword123',
        role: 'USER',
        emailVerified: expect.any(Date),
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      }
    })
  })

  it('should return error for missing fields', async () => {
    const requestBody = {
      name: 'Test User',
      email: 'test@example.com',
      // password missing
    }

    const request = new NextRequest('http://localhost:3000/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(requestBody),
      headers: {
        'Content-Type': 'application/json',
      },
    })

    const response = await POST(request)
    const data = await response.json()

    expect(response.status).toBe(400)
    expect(data.message).toBe('Todos los campos son requeridos')
  })

  it('should return error for invalid email format', async () => {
    const requestBody = {
      name: 'Test User',
      email: 'invalid-email',
      password: 'password123',
    }

    const request = new NextRequest('http://localhost:3000/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(requestBody),
      headers: {
        'Content-Type': 'application/json',
      },
    })

    const response = await POST(request)
    const data = await response.json()

    expect(response.status).toBe(400)
    expect(data.message).toBe('Formato de correo electrónico inválido')
  })

  it('should return error for short password', async () => {
    const requestBody = {
      name: 'Test User',
      email: 'test@example.com',
      password: '123',
    }

    const request = new NextRequest('http://localhost:3000/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(requestBody),
      headers: {
        'Content-Type': 'application/json',
      },
    })

    const response = await POST(request)
    const data = await response.json()

    expect(response.status).toBe(400)
    expect(data.message).toBe('La contraseña debe tener al menos 6 caracteres')
  })

  it('should return error for existing user', async () => {
    const requestBody = {
      name: 'Test User',
      email: 'existing@example.com',
      password: 'password123',
    }

    mockPrisma.user.findUnique.mockResolvedValue({
      id: '1',
      email: 'existing@example.com',
    })

    const request = new NextRequest('http://localhost:3000/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(requestBody),
      headers: {
        'Content-Type': 'application/json',
      },
    })

    const response = await POST(request)
    const data = await response.json()

    expect(response.status).toBe(400)
    expect(data.message).toBe('Ya existe una cuenta con este correo electrónico')
  })

  it('should handle database errors', async () => {
    const requestBody = {
      name: 'Test User',
      email: 'test@example.com',
      password: 'password123',
    }

    mockPrisma.user.findUnique.mockRejectedValue(new Error('Database error'))

    const request = new NextRequest('http://localhost:3000/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(requestBody),
      headers: {
        'Content-Type': 'application/json',
      },
    })

    const response = await POST(request)
    const data = await response.json()

    expect(response.status).toBe(500)
    expect(data.message).toBe('Error interno del servidor')
  })
})