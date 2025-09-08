import { PrismaClient } from '@prisma/client'
import { hash } from 'bcryptjs'

const prisma = new PrismaClient()

async function seedAdminUser() {
  try {
    // Check if admin user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email: 'admin@example.com' }
    })

    if (existingUser) {
      console.log('Admin user already exists')
      return
    }

    // Create admin user
    const hashedPassword = await hash('admin123', 12)
    
    const adminUser = await prisma.user.create({
      data: {
        email: 'admin@example.com',
        name: 'Administrador',
        role: 'ADMIN',
        emailVerified: new Date(),
      }
    })

    console.log('Admin user created successfully:', adminUser.email)
    
    // Create a few more sample users
    const managerUser = await prisma.user.create({
      data: {
        email: 'manager@example.com',
        name: 'Gerente',
        role: 'MANAGER',
        emailVerified: new Date(),
      }
    })

    const regularUser = await prisma.user.create({
      data: {
        email: 'user@example.com',
        name: 'Usuario',
        role: 'USER',
        emailVerified: new Date(),
      }
    })

    console.log('Sample users created:')
    console.log('- Admin:', adminUser.email)
    console.log('- Manager:', managerUser.email)
    console.log('- User:', regularUser.email)
    
  } catch (error) {
    console.error('Error seeding admin user:', error)
  } finally {
    await prisma.$disconnect()
  }
}

seedAdminUser()