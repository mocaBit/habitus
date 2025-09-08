import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireAuth } from '@/lib/auth-helpers'

export async function GET(request: NextRequest) {
  const authResult = await requireAuth(request)
  if (authResult instanceof NextResponse) {
    return authResult
  }

  try {
    const { searchParams } = new URL(request.url)
    
    // Parámetros de paginación
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const offset = (page - 1) * limit
    
    // Parámetros de filtro
    const firstName = searchParams.get('first_name')
    const lastName = searchParams.get('last_name')
    const documentType = searchParams.get('document_type')
    const documentNumber = searchParams.get('document_number')
    const isOwner = searchParams.get('is_owner')
    const isResident = searchParams.get('is_resident')
    const isTenant = searchParams.get('is_tenant')
    
    // Parámetros de ordenamiento
    const sortBy = searchParams.get('sortBy') || 'first_name'
    const sortOrder = searchParams.get('sortOrder') || 'asc'
    
    // Construir filtros
    const where: any = {}
    
    if (firstName) {
      where.first_name = {
        contains: firstName,
        mode: 'insensitive'
      }
    }
    
    if (lastName) {
      where.last_name = {
        contains: lastName,
        mode: 'insensitive'
      }
    }
    
    if (documentType) {
      where.document_type = documentType
    }
    
    if (documentNumber) {
      where.document_number = {
        contains: documentNumber,
        mode: 'insensitive'
      }
    }
    
    if (isOwner !== null && isOwner !== '') {
      where.is_owner = isOwner === 'true'
    }
    
    if (isResident !== null && isResident !== '') {
      where.is_resident = isResident === 'true'
    }
    
    if (isTenant !== null && isTenant !== '') {
      where.is_tenant = isTenant === 'true'
    }
    
    // Obtener total de registros para paginación
    const total = await prisma.person.count({ where })
    
    // Obtener personas con paginación y filtros, incluyendo sus unidades activas
    const people = await prisma.person.findMany({
      where,
      skip: offset,
      take: limit,
      orderBy: {
        [sortBy]: sortOrder
      },
      include: {
        unitResidents: {
          where: {
            is_active: true
          },
          include: {
            unit: {
              select: {
                tower_block: true,
                apartment_number: true,
                status: true
              }
            }
          }
        }
      }
    })
    
    return NextResponse.json({
      people,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    })
    
  } catch (error) {
    console.error('Error fetching people:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  const authResult = await requireAuth(request)
  if (authResult instanceof NextResponse) {
    return authResult
  }

  try {
    const body = await request.json()
    
    const person = await prisma.person.create({
      data: {
        first_name: body.first_name,
        last_name: body.last_name,
        document_type: body.document_type,
        document_number: body.document_number,
        birth_date: body.birth_date ? new Date(body.birth_date) : null,
        mobile_phone: body.mobile_phone,
        landline_phone: body.landline_phone,
        email: body.email,
        is_owner: body.is_owner || false,
        is_resident: body.is_resident || false,
        is_tenant: body.is_tenant || false
      }
    })
    
    return NextResponse.json(person, { status: 201 })
    
  } catch (error) {
    console.error('Error creating person:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
