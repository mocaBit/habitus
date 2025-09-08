import { describe, it, expect, beforeEach, afterAll, vi } from 'vitest'
import { validateAuthConfig, getAuthProviders } from '../auth-config'

describe('auth-config', () => {
  const originalEnv = process.env

  beforeEach(() => {
    vi.resetModules()
    process.env = { ...originalEnv }
  })

  afterAll(() => {
    process.env = originalEnv
  })

  describe('validateAuthConfig', () => {
    it('should return valid when all required env vars are set', () => {
      process.env.NEXTAUTH_URL = 'http://localhost:3000'
      process.env.NEXTAUTH_SECRET = 'test-secret'
      process.env.GOOGLE_CLIENT_ID = 'test-client-id'
      process.env.GOOGLE_CLIENT_SECRET = 'test-client-secret'

      const result = validateAuthConfig()

      expect(result.isValid).toBe(true)
      expect(result.errors).toHaveLength(0)
      expect(result.hasGoogleAuth).toBe(true)
    })

    it('should return invalid when NEXTAUTH_URL is missing', () => {
      delete process.env.NEXTAUTH_URL
      process.env.NEXTAUTH_SECRET = 'test-secret'

      const result = validateAuthConfig()

      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('NEXTAUTH_URL is required')
    })

    it('should return invalid when NEXTAUTH_SECRET is missing', () => {
      process.env.NEXTAUTH_URL = 'http://localhost:3000'
      delete process.env.NEXTAUTH_SECRET

      const result = validateAuthConfig()

      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('NEXTAUTH_SECRET is required')
    })

    it('should handle partial Google OAuth configuration', () => {
      process.env.NEXTAUTH_URL = 'http://localhost:3000'
      process.env.NEXTAUTH_SECRET = 'test-secret'
      process.env.GOOGLE_CLIENT_ID = 'test-client-id'
      delete process.env.GOOGLE_CLIENT_SECRET

      const result = validateAuthConfig()

      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('GOOGLE_CLIENT_SECRET is required when GOOGLE_CLIENT_ID is set')
      expect(result.hasGoogleAuth).toBe(false)
    })

    it('should ignore placeholder Google OAuth values', () => {
      process.env.NEXTAUTH_URL = 'http://localhost:3000'
      process.env.NEXTAUTH_SECRET = 'test-secret'
      process.env.GOOGLE_CLIENT_ID = 'your-google-client-id-here'
      process.env.GOOGLE_CLIENT_SECRET = 'your-google-client-secret-here'

      const result = validateAuthConfig()

      expect(result.isValid).toBe(true)
      expect(result.hasGoogleAuth).toBe(false)
    })
  })

  describe('getAuthProviders', () => {
    it('should return only credentials when Google OAuth is not configured', () => {
      process.env.NEXTAUTH_URL = 'http://localhost:3000'
      process.env.NEXTAUTH_SECRET = 'test-secret'
      delete process.env.GOOGLE_CLIENT_ID
      delete process.env.GOOGLE_CLIENT_SECRET

      const providers = getAuthProviders()

      expect(providers).toEqual(['credentials'])
    })

    it('should return both providers when Google OAuth is configured', () => {
      process.env.NEXTAUTH_URL = 'http://localhost:3000'
      process.env.NEXTAUTH_SECRET = 'test-secret'
      process.env.GOOGLE_CLIENT_ID = 'test-client-id'
      process.env.GOOGLE_CLIENT_SECRET = 'test-client-secret'

      const providers = getAuthProviders()

      expect(providers).toEqual(['credentials', 'google'])
    })
  })
})