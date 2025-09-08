'use client'

import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { Building2, Users, Settings } from 'lucide-react'
import { UserNav } from '@/components/auth/user-nav'
import { HabitusLogo } from '@/components/ui/habitus-logo'

export function Navbar() {
  const { data: session } = useSession()

  if (!session) {
    return null
  }

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link href="/" className="flex items-center space-x-2">
              <HabitusLogo width={28} height={28} variant="light" />
              <span className="text-xl font-bold text-gray-900">Habitus</span>
            </Link>
            
            <div className="hidden md:flex space-x-6">
              <Link 
                href="/units" 
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <Building2 className="h-4 w-4" />
                <span>Unidades</span>
              </Link>
              
              <Link 
                href="/people" 
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <Users className="h-4 w-4" />
                <span>Residentes</span>
              </Link>
              
              {(session.user.role === 'ADMIN' || session.user.role === 'MANAGER') && (
                <Link 
                  href="/admin" 
                  className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
                >
                  <Settings className="h-4 w-4" />
                  <span>Administración</span>
                </Link>
              )}
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">
              Bienvenido, {session.user.name || session.user.email}
            </span>
            <UserNav />
          </div>
        </div>
      </div>
    </nav>
  )
}