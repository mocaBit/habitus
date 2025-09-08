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
    const towerBlock = searchParams.get('tower_block')
    const apartmentNumber = searchParams.get('apartment_number')
    const status = searchParams.get('status')
    const parkingSpace1 = searchParams.get('parking_space_1')
    const parkingSpace2 = searchParams.get('parking_space_2')
    
    // Parámetros de ordenamiento
    const sortBy = searchParams.get('sortBy') || 'tower_block'
    const sortOrder = searchParams.get('sortOrder') || 'asc'
    
    // Construir filtros
    const where: any = {}
    
    if (towerBlock) {
      where.tower_block = {
        contains: towerBlock,
        mode: 'insensitive'
      }
    }
    
    if (apartmentNumber) {
      where.apartment_number = {
        contains: apartmentNumber,
        mode: 'insensitive'
      }
    }
    
    if (status) {
      where.status = status
    }
    
    if (parkingSpace1) {
      where.parking_space_1 = {
        contains: parkingSpace1,
        mode: 'insensitive'
      }
    }
    
    if (parkingSpace2) {
      where.parking_space_2 = {
        contains: parkingSpace2,
        mode: 'insensitive'
      }
    }
    
    // Obtener total de registros para paginación
    const total = await prisma.unit.count({ where })
    
    // Obtener unidades con paginación y filtros
    const units = await prisma.unit.findMany({
      where,
      skip: offset,
      take: limit,
      orderBy: {
        [sortBy]: sortOrder
      }
    })
    
    return NextResponse.json({
      units,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    })
    
  } catch (error) {
    console.error('Error fetching units:', error)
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
    
    const unit = await prisma.unit.create({
      data: {
        tower_block: body.tower_block,
        apartment_number: body.apartment_number,
        area: body.area ? parseFloat(body.area) : null,
        status: body.status || 'OCCUPIED',
        parking_space_1: body.parking_space_1,
        parking_space_2: body.parking_space_2,
        storage_number: body.storage_number
      }
    })
    
    return NextResponse.json(unit, { status: 201 })
    
  } catch (error) {
    console.error('Error creating unit:', error)
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    )
  }
}
