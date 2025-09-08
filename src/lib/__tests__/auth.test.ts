import { describe, it, expect, beforeEach, vi } from 'vitest'
import { authOptions } from '../auth'
import { prisma } from '../prisma'

// Mock the prisma module
vi.mock('../prisma', () => ({
  prisma: {
    user: {
      findUnique: vi.fn(),
      create: vi.fn(),
    },
  },
}))

const mockPrisma = prisma as any

describe('authOptions', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    // Set up environment variables for testing
    process.env.NEXTAUTH_URL = 'http://localhost:3000'
    process.env.NEXTAUTH_SECRET = 'test-secret'
    process.env.GOOGLE_CLIENT_ID = 'test-client-id'
    process.env.GOOGLE_CLIENT_SECRET = 'test-client-secret'
  })

  describe('JWT callback', () => {
    it('should assign role for Google users with existing database record', async () => {
      const mockUser = { id: '1', email: 'test@example.com', role: 'ADMIN' }
      const mockAccount = { provider: 'google' }
      
      mockPrisma.user.findUnique.mockResolvedValue({
        id: '1',
        email: 'test@example.com',
        name: 'Test User',
        role: 'ADMIN',
        image: null,
        emailVerified: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      })

      const token = {}
      const result = await authOptions.callbacks!.jwt!({
        token,
        user: mockUser,
        account: mockAccount,
        trigger: 'signIn'
      })

      expect(mockPrisma.user.findUnique).toHaveBeenCalledWith({
        where: { email: 'test@example.com' }
      })
      expect(result.role).toBe('ADMIN')
    })

    it('should assign default role for new Google users', async () => {
      const mockUser = { id: '1', email: 'newuser@example.com' }
      const mockAccount = { provider: 'google' }
      
      mockPrisma.user.findUnique.mockResolvedValue(null)

      const token = {}
      const result = await authOptions.callbacks!.jwt!({
        token,
        user: mockUser,
        account: mockAccount,
        trigger: 'signIn'
      })

      expect(result.role).toBe('USER')
    })

    it('should handle database errors gracefully', async () => {
      const mockUser = { id: '1', email: 'test@example.com' }
      const mockAccount = { provider: 'google' }
      
      mockPrisma.user.findUnique.mockRejectedValue(new Error('Database error'))

      const token = {}
      const result = await authOptions.callbacks!.jwt!({
        token,
        user: mockUser,
        account: mockAccount,
        trigger: 'signIn'
      })

      expect(result.role).toBe('USER') // Fallback role
    })

    it('should use user role for non-Google providers', async () => {
      const mockUser = { id: '1', email: 'test@example.com', role: 'MANAGER' }
      const mockAccount = { provider: 'credentials' }

      const token = {}
      const result = await authOptions.callbacks!.jwt!({
        token,
        user: mockUser,
        account: mockAccount,
        trigger: 'signIn'
      })

      expect(result.role).toBe('MANAGER')
      expect(mockPrisma.user.findUnique).not.toHaveBeenCalled()
    })
  })

  describe('Session callback', () => {
    it('should include user role in session', async () => {
      const mockSession = {
        user: { email: 'test@example.com', name: 'Test User' },
        expires: '2024-01-01'
      }
      const mockToken = { sub: '1', role: 'ADMIN' }

      const result = await authOptions.callbacks!.session!({
        session: mockSession,
        token: mockToken
      })

      expect(result.user.id).toBe('1')
      expect(result.user.role).toBe('ADMIN')
      expect(result.user.email).toBe('test@example.com')
    })

    it('should use default role when token role is missing', async () => {
      const mockSession = {
        user: { email: 'test@example.com', name: 'Test User' },
        expires: '2024-01-01'
      }
      const mockToken = { sub: '1' }

      const result = await authOptions.callbacks!.session!({
        session: mockSession,
        token: mockToken
      })

      expect(result.user.role).toBe('USER')
    })
  })

  describe('SignIn callback', () => {
    it('should create new Google user in database', async () => {
      const mockUser = { 
        id: '1', 
        email: 'newuser@example.com', 
        name: 'New User',
        image: 'https://example.com/avatar.jpg'
      }
      const mockAccount = { provider: 'google' }
      const mockProfile = { name: 'New User', picture: 'https://example.com/avatar.jpg' }

      mockPrisma.user.findUnique.mockResolvedValue(null)
      mockPrisma.user.create.mockResolvedValue({
        id: '1',
        email: 'newuser@example.com',
        name: 'New User',
        role: 'USER',
        image: 'https://example.com/avatar.jpg',
        emailVerified: new Date(),
        createdAt: new Date(),
        updatedAt: new Date(),
      })

      const result = await authOptions.callbacks!.signIn!({
        user: mockUser,
        account: mockAccount,
        profile: mockProfile
      })

      expect(result).toBe(true)
      expect(mockPrisma.user.create).toHaveBeenCalledWith({
        data: {
          email: 'newuser@example.com',
          name: 'New User',
          image: 'https://example.com/avatar.jpg',
          role: 'USER',
          emailVerified: expect.any(Date),
        }
      })
    })

    it('should not create user if already exists', async () => {
      const mockUser = { 
        id: '1', 
        email: 'existing@example.com', 
        name: 'Existing User'
      }
      const mockAccount = { provider: 'google' }

      mockPrisma.user.findUnique.mockResolvedValue({
        id: '1',
        email: 'existing@example.com',
        name: 'Existing User',
        role: 'USER',
        image: null,
        emailVerified: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      })

      const result = await authOptions.callbacks!.signIn!({
        user: mockUser,
        account: mockAccount
      })

      expect(result).toBe(true)
      expect(mockPrisma.user.create).not.toHaveBeenCalled()
    })

    it('should return false for Google users without email', async () => {
      const mockUser = { id: '1', name: 'User Without Email' }
      const mockAccount = { provider: 'google' }

      const result = await authOptions.callbacks!.signIn!({
        user: mockUser,
        account: mockAccount
      })

      expect(result).toBe(false)
      expect(mockPrisma.user.findUnique).not.toHaveBeenCalled()
    })

    it('should handle database errors during user creation', async () => {
      const mockUser = { 
        id: '1', 
        email: 'test@example.com', 
        name: 'Test User'
      }
      const mockAccount = { provider: 'google' }

      mockPrisma.user.findUnique.mockResolvedValue(null)
      mockPrisma.user.create.mockRejectedValue(new Error('Database error'))

      const result = await authOptions.callbacks!.signIn!({
        user: mockUser,
        account: mockAccount
      })

      expect(result).toBe(false)
    })

    it('should allow non-Google providers', async () => {
      const mockUser = { 
        id: '1', 
        email: 'test@example.com', 
        name: 'Test User'
      }
      const mockAccount = { provider: 'credentials' }

      const result = await authOptions.callbacks!.signIn!({
        user: mockUser,
        account: mockAccount
      })

      expect(result).toBe(true)
      expect(mockPrisma.user.findUnique).not.toHaveBeenCalled()
    })
  })

  describe('Redirect callback', () => {
    it('should allow relative URLs', async () => {
      const result = await authOptions.callbacks!.redirect!({
        url: '/dashboard',
        baseUrl: 'http://localhost:3000'
      })

      expect(result).toBe('http://localhost:3000/dashboard')
    })

    it('should allow URLs on same origin', async () => {
      const result = await authOptions.callbacks!.redirect!({
        url: 'http://localhost:3000/dashboard',
        baseUrl: 'http://localhost:3000'
      })

      expect(result).toBe('http://localhost:3000/dashboard')
    })

    it('should redirect to base URL for external URLs', async () => {
      const result = await authOptions.callbacks!.redirect!({
        url: 'https://external-site.com/malicious',
        baseUrl: 'http://localhost:3000'
      })

      expect(result).toBe('http://localhost:3000')
    })

    it('should redirect to base URL by default', async () => {
      const result = await authOptions.callbacks!.redirect!({
        url: '',
        baseUrl: 'http://localhost:3000'
      })

      expect(result).toBe('http://localhost:3000')
    })
  })
})