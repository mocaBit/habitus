import { NextRequest, NextResponse } from 'next/server'
import { createPerson, getPeople, getOwners, getActiveResidents, searchPersonByName } from '@/lib/db'
import { requireAuth } from '@/lib/auth-helpers'

export async function GET(request: NextRequest) {
  const authResult = await requireAuth(request)
  if (authResult instanceof NextResponse) {
    return authResult
  }

  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type')
    const name = searchParams.get('name')

    let people

    if (name) {
      people = await searchPersonByName(name)
    } else if (type === 'owners') {
      people = await getOwners()
    } else if (type === 'residents') {
      people = await getActiveResidents()
    } else {
      people = await getPeople()
    }

    return NextResponse.json(people)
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
    const { 
      first_name, 
      last_name, 
      document_type, 
      document_number, 
      birth_date,
      mobile_phone,
      landline_phone,
      email,
      is_owner,
      is_resident,
      is_tenant
    } = body

    if (!first_name || !last_name || !document_type || !document_number) {
      return NextResponse.json(
        { error: 'first_name, last_name, document_type, and document_number are required' },
        { status: 400 }
      )
    }

    const person = await createPerson({
      first_name,
      last_name,
      document_type,
      document_number,
      birth_date: birth_date ? new Date(birth_date) : undefined,
      mobile_phone,
      landline_phone,
      email,
      is_owner: is_owner || false,
      is_resident: is_resident || false,
      is_tenant: is_tenant || false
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
