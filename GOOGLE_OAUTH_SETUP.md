# 🔐 Google OAuth Setup Guide for Habitus

## Quick Setup Checklist

### ✅ Step 1: Google Cloud Console
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create or select a project
3. Enable the Google+ API (or Google Identity API)

### ✅ Step 2: OAuth Consent Screen
1. Go to **APIs & Services** → **OAuth consent screen**
2. Choose **External** user type
3. Fill out the form:
   ```
   App name: Habitus - Residential Management
   User support email: [your-email@example.com]
   Authorized domains: localhost
   Developer contact: [your-email@example.com]
   ```
4. **Scopes**: Add these required scopes:
   - `../auth/userinfo.email`
   - `../auth/userinfo.profile`
   - `openid`
5. **Test users**: Add your email for testing

### ✅ Step 3: Create OAuth Credentials
1. Go to **APIs & Services** → **Credentials**
2. Click **Create Credentials** → **OAuth 2.0 Client IDs**
3. Configure:
   ```
   Application type: Web application
   Name: Habitus Web Client
   
   Authorized JavaScript origins:
   - http://localhost:3001
   - http://localhost:3000
   
   Authorized redirect URIs:
   - http://localhost:3001/api/auth/callback/google
   - http://localhost:3000/api/auth/callback/google
   ```

### ✅ Step 4: Update Environment Variables
Copy your credentials and update your `.env` file:

```bash
# Replace these with your actual Google OAuth credentials:
GOOGLE_CLIENT_ID="123456789-xxxxxxxxxxxxxxxxxxxxxxxxxx.apps.googleusercontent.com"
GOOGLE_CLIENT_SECRET="GOCSPX-xxxxxxxxxxxxxxxxxxxxxxxx"
```

## 🚀 Testing Google OAuth

1. **Start your development server:**
   ```bash
   npm run dev
   ```

2. **Test the login flow:**
   - Visit `http://localhost:3001`
   - Click "Continue with Google" on the login page
   - Authorize the application
   - You should be redirected back and logged in

## 🔒 Security Notes

- **For Production**: 
  - Add your production domain to authorized origins
  - Update redirect URIs with your production URLs
  - Review and configure privacy policy and terms of service URLs

- **User Roles**: 
  - New Google users are automatically assigned the `USER` role
  - You can manually update roles in the database if needed

## 🛠️ Troubleshooting

### Common Issues:

1. **"OAuth client not found"**
   - Check that your Client ID is correct in `.env`
   - Verify the authorized origins include your current URL

2. **"Redirect URI mismatch"**
   - Ensure redirect URI is exactly: `http://localhost:3001/api/auth/callback/google`
   - Check for trailing slashes or protocol mismatches

3. **"App not verified"**
   - For development, click "Advanced" → "Go to Habitus (unsafe)"
   - For production, complete the OAuth consent screen verification process

4. **User not created in database**
   - Check database connection
   - Verify Prisma schema is up to date
   - Check server logs for errors

## 📝 Next Steps

After Google OAuth is working:
- [ ] Test user role assignment
- [ ] Configure production domains
- [ ] Set up privacy policy (if publishing publicly)
- [ ] Consider adding more OAuth providers (GitHub, Microsoft, etc.)

## 🔧 Advanced Configuration

### Adding More Scopes
If you need additional Google services, add scopes in the OAuth consent screen:
- `../auth/calendar` - Google Calendar access
- `../auth/drive.readonly` - Google Drive read access
- `../auth/gmail.readonly` - Gmail read access

### Custom User Role Assignment
To automatically assign roles based on email domain:

```typescript
// In src/lib/auth.ts signIn callback
if (account?.provider === 'google') {
  let role = 'USER'
  
  // Assign admin role to specific domains
  if (user.email?.endsWith('@yourcompany.com')) {
    role = 'ADMIN'
  } else if (user.email?.endsWith('@management.com')) {
    role = 'MANAGER'
  }
  
  // Create user with custom role...
}
```