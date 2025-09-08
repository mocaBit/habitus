import { getServerSession } from "next-auth/next"
import { authOptions } from "./auth"
import { NextRequest, NextResponse } from "next/server"

export async function getServerAuthSession() {
  return await getServerSession(authOptions)
}

export async function requireAuth(request: NextRequest) {
  const session = await getServerAuthSession()
  
  if (!session) {
    return NextResponse.json(
      { error: "Unauthorized - Authentication required" },
      { status: 401 }
    )
  }
  
  return { session }
}

export async function requireAdmin(request: NextRequest) {
  const authResult = await requireAuth(request)
  
  if (authResult instanceof NextResponse) {
    return authResult
  }
  
  const { session } = authResult
  
  if (session.user.role !== 'ADMIN' && session.user.role !== 'MANAGER') {
    return NextResponse.json(
      { error: "Forbidden - Admin access required" },
      { status: 403 }
    )
  }
  
  return { session }
}