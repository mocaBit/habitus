import { NextAuthOptions } from "next-auth"
import { PrismaAdapter } from "@next-auth/prisma-adapter"
import CredentialsProvider from "next-auth/providers/credentials"
import GoogleProvider from "next-auth/providers/google"
import GitHubProvider from "next-auth/providers/github"
import { prisma } from "./prisma"
import bcrypt from "bcryptjs"

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      email: string
      name?: string | null
      image?: string | null
      role: string
    }
  }
  
  interface User {
    role?: string
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: string
  }
}

// - Admin: admin@example.com / admin123
// - Manager: manager@example.com / admin123
// - User: user@example.com / admin123


export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/auth/signin",
    signOut: "/auth/signout",
  },
  providers: [
    ...(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
      ? [
          GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            authorization: {
              params: {
                prompt: "consent",
                access_type: "offline",
                response_type: "code"
              }
            }
          }),
        ]
      : []),
    ...(process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET
      ? [
          GitHubProvider({
            clientId: process.env.GITHUB_CLIENT_ID,
            clientSecret: process.env.GITHUB_CLIENT_SECRET,
          }),
        ]
      : []),
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: {
          label: "Email",
          type: "email",
          placeholder: "admin@example.com",
        },
        password: {
          label: "Password",
          type: "password",
        },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          console.error('Missing credentials')
          return null
        }

        try {
          const user = await prisma.user.findUnique({
            where: {
              email: credentials.email,
            },
          })

          if (!user) {
            console.error('User not found:', credentials.email)
            return null
          }

          // Check password - support both hashed and demo passwords
          let isPasswordValid = false
          
          if (user.password) {
            // Check hashed password for registered users
            isPasswordValid = await bcrypt.compare(credentials.password, user.password)
            console.log('Checking hashed password for:', credentials.email)
          } else {
            // Legacy demo password check for seeded users
            isPasswordValid = credentials.password === "admin123"
            console.log('Checking demo password for:', credentials.email)
          }

          if (!isPasswordValid) {
            console.error('Invalid password for:', credentials.email)
            return null
          }

          console.log('Login successful for:', credentials.email)
          return {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
          }
        } catch (error) {
          console.error('Error in credentials authorize:', error)
          return null
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user, account }) {
      if (user) {
        try {
          // For OAuth users (Google, GitHub), assign default role
          if (account?.provider === 'google' || account?.provider === 'github') {
            // Check if user already exists in database
            const existingUser = await prisma.user.findUnique({
              where: { email: user.email! }
            })
            
            if (existingUser) {
              token.role = existingUser.role
            } else {
              // Assign default role for new OAuth users
              token.role = 'USER'
            }
          } else {
            token.role = user.role
          }
        } catch (error) {
          console.error('Error in JWT callback:', error)
          token.role = 'USER' // Fallback role
        }
      }
      return token
    },
    async session({ session, token }) {
      return {
        ...session,
        user: {
          ...session.user,
          id: token.sub!,
          role: token.role || 'USER',
        },
      }
    },
    async signIn({ user, account, profile }) {
      try {
        // Allow all sign-ins
        if (account?.provider === 'google' || account?.provider === 'github') {
          // Validate required fields
          if (!user.email) {
            console.error(`${account.provider} user missing email`)
            return false
          }

          // Auto-create user record for OAuth users if they don't exist
          const existingUser = await prisma.user.findUnique({
            where: { email: user.email }
          })
          
          if (!existingUser) {
            const userName = account.provider === 'google' 
              ? user.name || profile?.name || 'Usuario Google'
              : user.name || (profile as { login?: string })?.login || 'Usuario GitHub'
            
            const userImage = account.provider === 'google'
              ? user.image || (profile as { picture?: string })?.picture
              : user.image || (profile as { avatar_url?: string })?.avatar_url
            
            await prisma.user.create({
              data: {
                email: user.email,
                name: userName,
                image: userImage,
                role: 'USER',
                emailVerified: new Date(),
              }
            })
          }
        }
        return true
      } catch (error) {
        console.error('Error in signIn callback:', error)
        return false
      }
    },
    async redirect({ url, baseUrl }) {
      // Handle empty or undefined URLs
      if (!url) return baseUrl
      
      // Allows relative callback URLs
      if (url.startsWith("/")) return `${baseUrl}${url}`
      
      // Allows callback URLs on the same origin
      try {
        if (new URL(url).origin === baseUrl) return url
      } catch {
        // Invalid URL, return base URL
        return baseUrl
      }
      
      // Default redirect to home page after successful sign in
      return baseUrl
    },
  },
}