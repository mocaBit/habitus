import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Building2, Users, Settings } from 'lucide-react'
import { Navbar } from '@/components/layout/navbar'
import { HabitusLogo } from '@/components/ui/habitus-logo'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto py-12 px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Habitus</h1>
          <p className="text-xl text-gray-600">Sistema de Gestión de Conjuntos Residenciales</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <Link href="/units">
            <div className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex items-center justify-center w-12 h-12 bg-blue-50 rounded-lg mb-4">
                <HabitusLogo width={24} height={24} variant="blue" />
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Gestión de Unidades</h2>
              <p className="text-gray-600">Administra las unidades del conjunto residencial, incluyendo bloques, apartamentos y parqueaderos.</p>
            </div>
          </Link>
          
          <Link href="/people">
            <div className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mb-4">
                <Users className="h-6 w-6 text-green-600" />
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Gestión de Residentes</h2>
              <p className="text-gray-600">Gestiona la información de residentes, propietarios y visitantes del conjunto.</p>
            </div>
          </Link>
          
          <div className="bg-white rounded-lg shadow-sm border p-6 opacity-50">
            <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-4">
              <Settings className="h-6 w-6 text-purple-600" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Configuración</h2>
            <p className="text-gray-600">Configura los parámetros del sistema y gestiona usuarios.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
