'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { ChevronLeft, ChevronRight, Search, Plus, Edit, Trash2, User, Building2 } from 'lucide-react'
import { Navbar } from '@/components/layout/navbar'

interface UnitResident {
  id: number
  relationship: 'OWNER' | 'TENANT' | 'FAMILY_MEMBER' | 'DEPENDENT' | 'VISITOR'
  residency_start_date: string
  is_active: boolean
  unit: {
    tower_block: string
    apartment_number: string
    status: string
  }
}

interface Person {
  id: number
  first_name: string
  last_name: string
  document_type: 'ID_CARD' | 'FOREIGNER_ID' | 'PASSPORT' | 'TAX_ID' | 'FOREIGNER_DOCUMENT'
  document_number: string
  birth_date: string | null
  mobile_phone: string | null
  landline_phone: string | null
  email: string | null
  is_owner: boolean
  is_resident: boolean
  is_tenant: boolean
  createdAt: string
  updatedAt: string
  unitResidents: UnitResident[]
}

interface PaginationInfo {
  page: number
  limit: number
  total: number
  totalPages: number
}

const documentTypeOptions = [
  { value: 'ID_CARD', label: 'Cédula de Ciudadanía' },
  { value: 'FOREIGNER_ID', label: 'Cédula de Extranjería' },
  { value: 'PASSPORT', label: 'Pasaporte' },
  { value: 'TAX_ID', label: 'NIT' },
  { value: 'FOREIGNER_DOCUMENT', label: 'Documento de Extranjería' }
]

const relationshipOptions = [
  { value: 'OWNER', label: 'Propietario' },
  { value: 'TENANT', label: 'Arrendatario' },
  { value: 'FAMILY_MEMBER', label: 'Familiar' },
  { value: 'DEPENDENT', label: 'Dependiente' },
  { value: 'VISITOR', label: 'Visitante' }
]

const sortOptions = [
  { value: 'first_name', label: 'Nombre' },
  { value: 'last_name', label: 'Apellidos' },
  { value: 'document_number', label: 'Documento' },
  { value: 'email', label: 'Email' },
  { value: 'mobile_phone', label: 'Teléfono' },
  { value: 'createdAt', label: 'Fecha de Registro' }
]

export default function PeoplePage() {
  const [people, setPeople] = useState<Person[]>([])
  const [pagination, setPagination] = useState<PaginationInfo>({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0
  })
  const [loading, setLoading] = useState(true)
  
  // Filtros
  const [filters, setFilters] = useState({
    first_name: '',
    last_name: '',
    document_type: '',
    document_number: '',
    is_owner: '',
    is_resident: '',
    is_tenant: ''
  })
  
  // Ordenamiento
  const [sortBy, setSortBy] = useState('first_name')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc')

  const fetchPeople = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        page: pagination.page.toString(),
        limit: pagination.limit.toString(),
        sortBy,
        sortOrder,
        ...Object.fromEntries(
          Object.entries(filters).filter(([_, value]) => value !== '')
        )
      })

      const response = await fetch(`/api/people?${params}`)
      const data = await response.json()
      
      if (response.ok) {
        setPeople(data.people)
        setPagination(data.pagination)
      } else {
        console.error('Error fetching people:', data.error)
      }
    } catch (error) {
      console.error('Error fetching people:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPeople()
  }, [pagination.page, pagination.limit, sortBy, sortOrder, filters])

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }))
    setPagination(prev => ({ ...prev, page: 1 })) // Reset to first page when filtering
  }

  const handleSort = (field: string) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setSortBy(field)
      setSortOrder('asc')
    }
  }

  const clearFilters = () => {
    setFilters({
      first_name: '',
      last_name: '',
      document_type: '',
      document_number: '',
      is_owner: '',
      is_resident: '',
      is_tenant: ''
    })
    setPagination(prev => ({ ...prev, page: 1 }))
  }

  const getDocumentTypeLabel = (type: string) => {
    const option = documentTypeOptions.find(opt => opt.value === type)
    return option ? option.label : type
  }

  const getRelationshipLabel = (relationship: string) => {
    const option = relationshipOptions.find(opt => opt.value === relationship)
    return option ? option.label : relationship
  }

  const getRelationshipColor = (relationship: string) => {
    switch (relationship) {
      case 'OWNER':
        return 'bg-blue-100 text-blue-800'
      case 'TENANT':
        return 'bg-green-100 text-green-800'
      case 'FAMILY_MEMBER':
        return 'bg-purple-100 text-purple-800'
      case 'DEPENDENT':
        return 'bg-orange-100 text-orange-800'
      case 'VISITOR':
        return 'bg-gray-100 text-gray-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getRoleBadges = (person: Person) => {
    const badges = []
    if (person.is_owner) badges.push({ label: 'Propietario', color: 'bg-blue-100 text-blue-800' })
    if (person.is_resident) badges.push({ label: 'Residente', color: 'bg-green-100 text-green-800' })
    if (person.is_tenant) badges.push({ label: 'Arrendatario', color: 'bg-purple-100 text-purple-800' })
    return badges
  }

  const formatDate = (dateString: string | null) => {
    if (!dateString) return '-'
    return new Date(dateString).toLocaleDateString('es-ES')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto py-8 px-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Gestión de Residentes</h1>
        <Button className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Nuevo Residente
        </Button>
      </div>

      {/* Filtros */}
      <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Filtros</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nombre
            </label>
            <Input
              placeholder="Buscar nombre..."
              value={filters.first_name}
              onChange={(e) => handleFilterChange('first_name', e.target.value)}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Apellidos
            </label>
            <Input
              placeholder="Buscar apellidos..."
              value={filters.last_name}
              onChange={(e) => handleFilterChange('last_name', e.target.value)}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tipo de Documento
            </label>
            <Select
              value={filters.document_type}
              onValueChange={(value) => handleFilterChange('document_type', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Todos los tipos" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los tipos</SelectItem>
                {documentTypeOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Número de Documento
            </label>
            <Input
              placeholder="Buscar documento..."
              value={filters.document_number}
              onChange={(e) => handleFilterChange('document_number', e.target.value)}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Es Propietario
            </label>
            <Select
              value={filters.is_owner}
              onValueChange={(value) => handleFilterChange('is_owner', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Todos" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="true">Sí</SelectItem>
                <SelectItem value="false">No</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Es Residente
            </label>
            <Select
              value={filters.is_resident}
              onValueChange={(value) => handleFilterChange('is_resident', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Todos" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="true">Sí</SelectItem>
                <SelectItem value="false">No</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Es Arrendatario
            </label>
            <Select
              value={filters.is_tenant}
              onValueChange={(value) => handleFilterChange('is_tenant', value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Todos" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="true">Sí</SelectItem>
                <SelectItem value="false">No</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex items-end">
            <Button
              variant="outline"
              onClick={clearFilters}
              className="w-full"
            >
              Limpiar Filtros
            </Button>
          </div>
        </div>
      </div>

      {/* Tabla */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="p-6 border-b">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold">Residentes</h2>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <label className="text-sm font-medium text-gray-700">Ordenar por:</label>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {sortOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                >
                  {sortOrder === 'asc' ? '↑' : '↓'}
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead 
                  className="cursor-pointer hover:bg-gray-50"
                  onClick={() => handleSort('first_name')}
                >
                  Nombre
                </TableHead>
                <TableHead 
                  className="cursor-pointer hover:bg-gray-50"
                  onClick={() => handleSort('last_name')}
                >
                  Apellidos
                </TableHead>
                <TableHead 
                  className="cursor-pointer hover:bg-gray-50"
                  onClick={() => handleSort('document_number')}
                >
                  Documento
                </TableHead>
                <TableHead>Roles</TableHead>
                <TableHead>Unidades</TableHead>
                <TableHead 
                  className="cursor-pointer hover:bg-gray-50"
                  onClick={() => handleSort('mobile_phone')}
                >
                  Teléfono
                </TableHead>
                <TableHead 
                  className="cursor-pointer hover:bg-gray-50"
                  onClick={() => handleSort('email')}
                >
                  Email
                </TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-8">
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
                      <span className="ml-2">Cargando...</span>
                    </div>
                  </TableCell>
                </TableRow>
              ) : people.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-8 text-gray-500">
                    No se encontraron residentes
                  </TableCell>
                </TableRow>
              ) : (
                people.map((person) => (
                  <TableRow key={person.id}>
                    <TableCell className="font-medium">{person.first_name}</TableCell>
                    <TableCell>{person.last_name}</TableCell>
                    <TableCell>
                      <div>
                        <div className="text-sm text-gray-500">
                          {getDocumentTypeLabel(person.document_type)}
                        </div>
                        <div className="font-medium">{person.document_number}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {getRoleBadges(person).map((badge, index) => (
                          <span
                            key={index}
                            className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${badge.color}`}
                          >
                            {badge.label}
                          </span>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell>
                      {person.unitResidents.length > 0 ? (
                        <div className="space-y-1">
                          {person.unitResidents.map((unitResident, index) => (
                            <div key={index} className="flex items-center gap-2">
                              <Building2 className="h-3 w-3 text-gray-400" />
                              <span className="text-sm">
                                {unitResident.unit.tower_block} {unitResident.unit.apartment_number}
                              </span>
                              <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium ${getRelationshipColor(unitResident.relationship)}`}>
                                {getRelationshipLabel(unitResident.relationship)}
                              </span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <span className="text-gray-400 text-sm">Sin unidades</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <div>
                        {person.mobile_phone && (
                          <div className="text-sm">{person.mobile_phone}</div>
                        )}
                        {person.landline_phone && (
                          <div className="text-sm text-gray-500">{person.landline_phone}</div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      {person.email ? (
                        <span className="text-sm text-blue-600 hover:underline cursor-pointer">
                          {person.email}
                        </span>
                      ) : (
                        <span className="text-gray-400 text-sm">-</span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        {/* Paginación */}
        <div className="px-6 py-4 border-t">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-700">
              Mostrando {((pagination.page - 1) * pagination.limit) + 1} a{' '}
              {Math.min(pagination.page * pagination.limit, pagination.total)} de{' '}
              {pagination.total} resultados
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
                disabled={pagination.page <= 1}
              >
                <ChevronLeft className="h-4 w-4" />
                Anterior
              </Button>
              
              <div className="flex items-center gap-1">
                {Array.from({ length: Math.min(5, pagination.totalPages) }, (_, i) => {
                  const pageNum = i + 1
                  return (
                    <Button
                      key={pageNum}
                      variant={pagination.page === pageNum ? "default" : "outline"}
                      size="sm"
                      onClick={() => setPagination(prev => ({ ...prev, page: pageNum }))}
                      className="w-8 h-8 p-0"
                    >
                      {pageNum}
                    </Button>
                  )
                })}
              </div>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
                disabled={pagination.page >= pagination.totalPages}
              >
                Siguiente
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  )
}
