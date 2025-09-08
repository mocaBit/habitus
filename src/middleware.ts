import { withAuth } from "next-auth/middleware"
import { NextResponse } from "next/server"

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token
    const isAuthPage = req.nextUrl.pathname.startsWith('/auth')
    
    // If user is not authenticated and trying to access protected routes
    if (!token && !isAuthPage) {
      return NextResponse.redirect(new URL('/auth/signin', req.url))
    }
    
    // If user is authenticated and trying to access auth pages
    if (token && isAuthPage) {
      return NextResponse.redirect(new URL('/', req.url))
    }
    
    // Check for admin routes
    if (req.nextUrl.pathname.startsWith('/admin')) {
      if (!token || (token.role !== 'ADMIN' && token.role !== 'MANAGER')) {
        return NextResponse.redirect(new URL('/', req.url))
      }
    }
    
    return NextResponse.next()
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        // Allow access to auth pages without token
        if (req.nextUrl.pathname.startsWith('/auth')) {
          return true
        }
        // Require token for all other pages
        return !!token
      },
    },
  }
)

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api/auth (NextAuth API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public (public files)
     */
    '/((?!api/auth|_next/static|_next/image|favicon.ico|public).*)',
  ],
}