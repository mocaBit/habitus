import { NextRequest, NextResponse } from 'next/server'
import { createUnit, getUnits, getAvailableUnits } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const onlyAvailable = searchParams.get('available') === 'true'

    let units
    if (onlyAvailable) {
      units = await getAvailableUnits()
    } else {
      units = await getUnits()
    }

    return NextResponse.json(units)
  } catch (error) {
    console.error('Error fetching units:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { 
      tower_block, 
      apartment_number, 
      area, 
      status, 
      acquisition_date,
      parking_space_1,
      parking_space_2,
      storage_number 
    } = body

    if (!tower_block || !apartment_number) {
      return NextResponse.json(
        { error: 'tower_block and apartment_number are required' },
        { status: 400 }
      )
    }

    const unit = await createUnit({
      tower_block,
      apartment_number,
      area: area ? parseFloat(area) : undefined,
      status,
      acquisition_date: acquisition_date ? new Date(acquisition_date) : undefined,
      parking_space_1,
      parking_space_2,
      storage_number
    })

    return NextResponse.json(unit, { status: 201 })
  } catch (error) {
    console.error('Error creating unit:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
