import { prisma } from './prisma'
import { Unit, Person, UnitResident, UnitStatus, DocumentType, UnitRelationship } from '@prisma/client'

// Types for queries with relations
export type UnitWithResidents = Unit & {
  unitResidents: (UnitResident & {
    person: Person
  })[]
}

export type PersonWithUnits = Person & {
  unitResidents: (UnitResident & {
    unit: Unit
  })[]
}

export type UnitResidentWithDetails = UnitResident & {
  unit: Unit
  person: Person
}

// ===== UNIT FUNCTIONS =====

export async function createUnit(data: {
  tower_block: string
  apartment_number: string
  area?: number
  status?: UnitStatus
  acquisition_date?: Date
  parking_space_1?: string
  parking_space_2?: string
  storage_number?: string
}): Promise<Unit> {
  return await prisma.unit.create({
    data,
  })
}

export async function getUnits(): Promise<Unit[]> {
  return await prisma.unit.findMany({
    orderBy: [
      { tower_block: 'asc' },
      { apartment_number: 'asc' }
    ],
  })
}

export async function getUnitById(id: number): Promise<Unit | null> {
  return await prisma.unit.findUnique({
    where: { id },
  })
}

export async function getUnitWithResidents(id: number): Promise<UnitWithResidents | null> {
  return await prisma.unit.findUnique({
    where: { id },
    include: {
      unitResidents: {
        where: { is_active: true },
        include: {
          person: true,
        },
        orderBy: { residency_start_date: 'desc' },
      },
    },
  })
}

export async function updateUnit(
  id: number,
  data: Partial<Pick<Unit, 'tower_block' | 'apartment_number' | 'area' | 'status' | 'acquisition_date' | 'parking_space_1' | 'parking_space_2' | 'storage_number'>>
): Promise<Unit> {
  return await prisma.unit.update({
    where: { id },
    data,
  })
}

export async function deleteUnit(id: number): Promise<Unit> {
  return await prisma.unit.delete({
    where: { id },
  })
}

// ===== PERSON FUNCTIONS =====

export async function createPerson(data: {
  first_name: string
  last_name: string
  document_type: DocumentType
  document_number: string
  birth_date?: Date
  mobile_phone?: string
  landline_phone?: string
  email?: string
  is_owner?: boolean
  is_resident?: boolean
  is_tenant?: boolean
}): Promise<Person> {
  return await prisma.person.create({
    data,
  })
}

export async function getPeople(): Promise<Person[]> {
  return await prisma.person.findMany({
    orderBy: [
      { last_name: 'asc' },
      { first_name: 'asc' }
    ],
  })
}

export async function getPersonById(id: number): Promise<Person | null> {
  return await prisma.person.findUnique({
    where: { id },
  })
}

export async function getPersonByDocument(document_number: string): Promise<Person | null> {
  return await prisma.person.findUnique({
    where: { document_number },
  })
}

export async function getPersonWithUnits(id: number): Promise<PersonWithUnits | null> {
  return await prisma.person.findUnique({
    where: { id },
    include: {
      unitResidents: {
        where: { is_active: true },
        include: {
          unit: true,
        },
        orderBy: { residency_start_date: 'desc' },
      },
    },
  })
}

export async function updatePerson(
  id: number,
  data: Partial<Pick<Person, 'first_name' | 'last_name' | 'document_type' | 'document_number' | 'birth_date' | 'mobile_phone' | 'landline_phone' | 'email' | 'is_owner' | 'is_resident' | 'is_tenant'>>
): Promise<Person> {
  return await prisma.person.update({
    where: { id },
    data,
  })
}

export async function deletePerson(id: number): Promise<Person> {
  return await prisma.person.delete({
    where: { id },
  })
}

// ===== UNIT RESIDENT FUNCTIONS =====

export async function createUnitResident(data: {
  unit_id: number
  person_id: number
  relationship: UnitRelationship
  residency_start_date?: Date
  residency_end_date?: Date
  is_active?: boolean
}): Promise<UnitResident> {
  return await prisma.unitResident.create({
    data,
  })
}

export async function getUnitResidents(unit_id: number): Promise<UnitResidentWithDetails[]> {
  return await prisma.unitResident.findMany({
    where: { 
      unit_id,
      is_active: true 
    },
    include: {
      unit: true,
      person: true,
    },
    orderBy: { residency_start_date: 'desc' },
  })
}

export async function getPersonUnits(person_id: number): Promise<UnitResidentWithDetails[]> {
  return await prisma.unitResident.findMany({
    where: { 
      person_id,
      is_active: true 
    },
    include: {
      unit: true,
      person: true,
    },
    orderBy: { residency_start_date: 'desc' },
  })
}

export async function updateUnitResident(
  id: number,
  data: Partial<Pick<UnitResident, 'relationship' | 'residency_start_date' | 'residency_end_date' | 'is_active'>>
): Promise<UnitResident> {
  return await prisma.unitResident.update({
    where: { id },
    data,
  })
}

export async function deactivateUnitResident(id: number, end_date?: Date): Promise<UnitResident> {
  return await prisma.unitResident.update({
    where: { id },
    data: {
      is_active: false,
      residency_end_date: end_date || new Date(),
    },
  })
}

// ===== SPECIALIZED QUERY FUNCTIONS =====

export async function getAvailableUnits(): Promise<Unit[]> {
  return await prisma.unit.findMany({
    where: { status: 'VACANT' },
    orderBy: [
      { tower_block: 'asc' },
      { apartment_number: 'asc' }
    ],
  })
}

export async function getOwners(): Promise<Person[]> {
  return await prisma.person.findMany({
    where: { is_owner: true },
    orderBy: [
      { last_name: 'asc' },
      { first_name: 'asc' }
    ],
  })
}

export async function getActiveResidents(): Promise<Person[]> {
  return await prisma.person.findMany({
    where: { is_resident: true },
    orderBy: [
      { last_name: 'asc' },
      { first_name: 'asc' }
    ],
  })
}

export async function searchPersonByName(name: string): Promise<Person[]> {
  return await prisma.person.findMany({
    where: {
      OR: [
        { first_name: { contains: name, mode: 'insensitive' } },
        { last_name: { contains: name, mode: 'insensitive' } },
      ],
    },
    orderBy: [
      { last_name: 'asc' },
      { first_name: 'asc' }
    ],
  })
}

// Export Prisma client for direct use
export { prisma }
