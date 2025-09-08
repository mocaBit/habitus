export function validateAuthConfig() {
  const errors: string[] = []
  
  // Check NextAuth configuration
  if (!process.env.NEXTAUTH_URL) {
    errors.push('NEXTAUTH_URL is required')
  }
  
  if (!process.env.NEXTAUTH_SECRET) {
    errors.push('NEXTAUTH_SECRET is required')
  }
  
  // Check Google OAuth configuration
  const hasGoogleClientId = process.env.GOOGLE_CLIENT_ID && 
    process.env.GOOGLE_CLIENT_ID !== 'your-google-client-id-here'
  const hasGoogleClientSecret = process.env.GOOGLE_CLIENT_SECRET && 
    process.env.GOOGLE_CLIENT_SECRET !== 'your-google-client-secret-here'
  
  if (hasGoogleClientId && !hasGoogleClientSecret) {
    errors.push('GOOGLE_CLIENT_SECRET is required when GOOGLE_CLIENT_ID is set')
  }
  
  if (!hasGoogleClientId && hasGoogleClientSecret) {
    errors.push('GOOGLE_CLIENT_ID is required when GOOGLE_CLIENT_SECRET is set')
  }

  // Check GitHub OAuth configuration
  const hasGitHubClientId = process.env.GITHUB_CLIENT_ID && 
    process.env.GITHUB_CLIENT_ID !== 'your-github-client-id-here'
  const hasGitHubClientSecret = process.env.GITHUB_CLIENT_SECRET && 
    process.env.GITHUB_CLIENT_SECRET !== 'your-github-client-secret-here'
  
  if (hasGitHubClientId && !hasGitHubClientSecret) {
    errors.push('GITHUB_CLIENT_SECRET is required when GITHUB_CLIENT_ID is set')
  }
  
  if (!hasGitHubClientId && hasGitHubClientSecret) {
    errors.push('GITHUB_CLIENT_ID is required when GITHUB_CLIENT_SECRET is set')
  }
  
  return {
    isValid: errors.length === 0,
    errors,
    hasGoogleAuth: Boolean(hasGoogleClientId && hasGoogleClientSecret),
    hasGitHubAuth: Boolean(hasGitHubClientId && hasGitHubClientSecret)
  }
}

export function getAuthProviders() {
  const config = validateAuthConfig()
  const providers = ['credentials']
  
  if (config.hasGoogleAuth) {
    providers.push('google')
  }
  
  if (config.hasGitHubAuth) {
    providers.push('github')
  }
  
  return providers
}