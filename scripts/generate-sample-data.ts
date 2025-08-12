import { UnitStatus, DocumentType, UnitRelationship } from '@prisma/client'

// Configuración del conjunto residencial
const CONFIG = {
  towers: 3,
  floors: 19,
  apartmentsPerFloor: 8,
  totalApartments: 3 * 19 * 8 // 456 apartamentos
}

// Distribución de ocupación por tipo de familia
const OCCUPATION_DISTRIBUTION = {
  singlePerson: 0.50,    // 50% - 1 persona
  couple: 0.35,          // 35% - 2 personas
  threePeople: 0.15,     // 15% - 3 personas
  fourPeople: 0.10       // 10% - 4 personas
}

// Nombres de muestra para generar datos realistas
const FIRST_NAMES = [
  'Juan', 'María', 'Carlos', 'Ana', 'Luis', 'Carmen', 'Pedro', 'Isabel',
  'Miguel', 'Rosa', 'Jorge', 'Patricia', 'Fernando', 'Lucía', 'Roberto', 'Elena',
  'Diego', 'Sofia', 'Andrés', 'Valentina', 'Alejandro', 'Camila', 'Daniel', 'Natalia',
  'Ricardo', 'Gabriela', 'Francisco', 'Daniela', 'Eduardo', 'Mariana', 'Javier', 'Andrea',
  'Manuel', 'Carolina', 'Alberto', 'Paula', 'Hernán', 'Catalina', 'Gustavo', 'Valeria',
  'Rodrigo', 'Jimena', 'Felipe', 'Antonella', 'Sebastián', 'Renata', 'Cristian', 'Mía',
  'David', 'Emma', 'José', 'Olivia', 'Mario', 'Sara', 'Arturo', 'Victoria',
  'Rafael', 'Isabella', 'Oscar', 'Samantha', 'Hugo', 'Adriana', 'Raúl', 'Diana',
  'Ernesto', 'Claudia', 'Alfonso', 'Monica', 'Gerardo', 'Verónica', 'Ignacio', 'Teresa',
  'Emilio', 'Ruth', 'Armando', 'Silvia', 'Rolando', 'Beatriz', 'Salvador', 'Norma',
  'Federico', 'Gloria', 'Leonardo', 'Martha', 'César', 'Lourdes', 'Adolfo', 'Yolanda',
  'Bernardo', 'Consuelo', 'René', 'Guadalupe', 'Mauricio', 'Alicia', 'Octavio', 'Dolores'
]

const LAST_NAMES = [
  'García', 'Rodríguez', 'González', 'Fernández', 'López', 'Martínez', 'Sánchez', 'Pérez',
  'Gómez', 'Martin', 'Jiménez', 'Ruiz', 'Hernández', 'Díaz', 'Moreno', 'Muñoz',
  'Álvarez', 'Romero', 'Alonso', 'Gutiérrez', 'Navarro', 'Torres', 'Domínguez', 'Vázquez',
  'Ramos', 'Gil', 'Ramírez', 'Serrano', 'Blanco', 'Suárez', 'Molina', 'Morales',
  'Ortega', 'Delgado', 'Castro', 'Ortiz', 'Rubio', 'Marín', 'Sanz', 'Iglesias',
  'Medina', 'Cortés', 'Garrido', 'Castillo', 'Santos', 'Lozano', 'Guerrero', 'Cano',
  'Prieto', 'Méndez', 'Cruz', 'Calvo', 'Gallego', 'Vidal', 'León', 'Herrera',
  'Márquez', 'Peña', 'Flores', 'Vega', 'Fuentes', 'Carrasco', 'Diez', 'Cabrera',
  'Reyes', 'Núñez', 'Aguilar', 'Pascual', 'Herrero', 'Santana', 'Lorenzo', 'Hidalgo',
  'Montero', 'Ibáñez', 'Giménez', 'Ferrer', 'Duran', 'Santiago', 'Benítez', 'Vargas',
  'Mora', 'Vicente', 'Arias', 'Carmona', 'Crespo', 'Reyes', 'Soto', 'Pastor',
  'Velasco', 'Soler', 'Moya', 'Esteban', 'Parra', 'Bravo', 'Gallardo', 'Rojas'
]

// Generar número de apartamento basado en torre, piso y posición
function generateApartmentNumber(tower: number, floor: number, position: number): string {
  const baseNumber = (tower - 1) * 8 + (floor - 1) * 24 + position
  return (100 + baseNumber).toString()
}

// Generar torre y bloque
function generateTowerBlock(tower: number): string {
  return `Torre ${tower}`
}

// Generar área aleatoria entre 60 y 120 m²
function generateArea(): number {
  return Math.floor(Math.random() * 61) + 60 // 60-120 m²
}

// Generar estado aleatorio con distribución realista
function generateStatus(): UnitStatus {
  const rand = Math.random()
  if (rand < 0.85) return 'OCCUPIED'      // 85% habitados
  if (rand < 0.90) return 'VACANT'        // 5% desocupados
  if (rand < 0.95) return 'FOR_RENT'      // 5% en alquiler
  return 'FOR_SALE'                       // 5% en venta
}

// Generar fecha de adquisición aleatoria (últimos 10 años)
function generateAcquisitionDate(): Date {
  const now = new Date()
  const yearsAgo = Math.floor(Math.random() * 10) + 1
  const monthsAgo = Math.floor(Math.random() * 12)
  const daysAgo = Math.floor(Math.random() * 30)
  
  const date = new Date(now)
  date.setFullYear(date.getFullYear() - yearsAgo)
  date.setMonth(date.getMonth() - monthsAgo)
  date.setDate(date.getDate() - daysAgo)
  
  return date
}

// Generar parqueadero aleatorio
function generateParkingSpace(): string | null {
  if (Math.random() < 0.8) { // 80% tienen parqueadero
    return `P-${Math.floor(Math.random() * 200) + 1}`
  }
  return null
}

// Generar depósito aleatorio
function generateStorageNumber(): string | null {
  if (Math.random() < 0.6) { // 60% tienen depósito
    return `D-${Math.floor(Math.random() * 100) + 1}`
  }
  return null
}

// Generar persona aleatoria
function generatePerson(id: number, isOwner: boolean = false): any {
  const firstName = FIRST_NAMES[Math.floor(Math.random() * FIRST_NAMES.length)]
  const lastName = LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)]
  const documentTypes: DocumentType[] = ['ID_CARD', 'FOREIGNER_ID', 'PASSPORT']
  const documentType = documentTypes[Math.floor(Math.random() * documentTypes.length)]
  
  // Generar fecha de nacimiento (18-80 años)
  const now = new Date()
  const age = Math.floor(Math.random() * 62) + 18
  const birthDate = new Date(now)
  birthDate.setFullYear(birthDate.getFullYear() - age)
  birthDate.setMonth(Math.floor(Math.random() * 12))
  birthDate.setDate(Math.floor(Math.random() * 28) + 1)
  
  return {
    id: id,
    first_name: firstName,
    last_name: lastName,
    document_type: documentType,
    document_number: `${Math.floor(Math.random() * 90000000) + 10000000}`, // 8 dígitos
    birth_date: birthDate,
    mobile_phone: `3${Math.floor(Math.random() * 90000000) + 10000000}`, // Celular colombiano
    landline_phone: Math.random() < 0.7 ? `${Math.floor(Math.random() * 9000000) + 1000000}` : null,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@email.com`,
    is_owner: isOwner,
    is_resident: true,
    is_tenant: !isOwner,
    createdAt: new Date(),
    updatedAt: new Date()
  }
}

// Generar familia basada en el tipo de ocupación
function generateFamily(unitId: number, familyType: string): any[] {
  const people: any[] = []
  const relationships: UnitRelationship[] = ['OWNER', 'TENANT', 'FAMILY_MEMBER', 'DEPENDENT']
  
  let personId = unitId * 10 // ID único para cada persona
  
  switch (familyType) {
    case 'singlePerson':
      // 1 persona - 50% propietario, 50% arrendatario
      const isOwner = Math.random() < 0.5
      people.push({
        ...generatePerson(personId, isOwner),
        relationship: isOwner ? 'OWNER' : 'TENANT'
      })
      break
      
    case 'couple':
      // 2 personas - pareja
      const coupleOwner = Math.random() < 0.6 // 60% son propietarios
      people.push({
        ...generatePerson(personId, coupleOwner),
        relationship: coupleOwner ? 'OWNER' : 'TENANT'
      })
      people.push({
        ...generatePerson(personId + 1, false),
        relationship: 'FAMILY_MEMBER'
      })
      break
      
    case 'threePeople':
      // 3 personas - familia pequeña
      const threeOwner = Math.random() < 0.7 // 70% son propietarios
      people.push({
        ...generatePerson(personId, threeOwner),
        relationship: threeOwner ? 'OWNER' : 'TENANT'
      })
      people.push({
        ...generatePerson(personId + 1, false),
        relationship: 'FAMILY_MEMBER'
      })
      people.push({
        ...generatePerson(personId + 2, false),
        relationship: 'DEPENDENT'
      })
      break
      
    case 'fourPeople':
      // 4 personas - familia completa
      const fourOwner = Math.random() < 0.8 // 80% son propietarios
      people.push({
        ...generatePerson(personId, fourOwner),
        relationship: fourOwner ? 'OWNER' : 'TENANT'
      })
      people.push({
        ...generatePerson(personId + 1, false),
        relationship: 'FAMILY_MEMBER'
      })
      people.push({
        ...generatePerson(personId + 2, false),
        relationship: 'FAMILY_MEMBER'
      })
      people.push({
        ...generatePerson(personId + 3, false),
        relationship: 'DEPENDENT'
      })
      break
  }
  
  return people
}

// Generar todas las unidades
function generateUnits(): any[] {
  const units: any[] = []
  let unitId = 1
  
  for (let tower = 1; tower <= CONFIG.towers; tower++) {
    for (let floor = 1; floor <= CONFIG.floors; floor++) {
      for (let position = 1; position <= CONFIG.apartmentsPerFloor; position++) {
        const apartmentNumber = generateApartmentNumber(tower, floor, position)
        
        units.push({
          id: unitId,
          tower_block: generateTowerBlock(tower),
          apartment_number: apartmentNumber,
          area: generateArea(),
          status: generateStatus(),
          acquisition_date: generateAcquisitionDate(),
          parking_space_1: generateParkingSpace(),
          parking_space_2: Math.random() < 0.2 ? generateParkingSpace() : null, // 20% tienen segundo parqueadero
          storage_number: generateStorageNumber(),
          createdAt: new Date(),
          updatedAt: new Date()
        })
        
        unitId++
      }
    }
  }
  
  return units
}

// Generar todas las personas y relaciones
function generatePeopleAndRelationships(): { people: any[], relationships: any[] } {
  const people: any[] = []
  const relationships: any[] = []
  let personId = 1
  let relationshipId = 1
  
  const units = generateUnits()
  
  units.forEach((unit, index) => {
    // Determinar tipo de familia basado en distribución
    const rand = Math.random()
    let familyType: string
    
    if (rand < OCCUPATION_DISTRIBUTION.singlePerson) {
      familyType = 'singlePerson'
    } else if (rand < OCCUPATION_DISTRIBUTION.singlePerson + OCCUPATION_DISTRIBUTION.couple) {
      familyType = 'couple'
    } else if (rand < OCCUPATION_DISTRIBUTION.singlePerson + OCCUPATION_DISTRIBUTION.couple + OCCUPATION_DISTRIBUTION.threePeople) {
      familyType = 'threePeople'
    } else {
      familyType = 'fourPeople'
    }
    
    // Generar familia para esta unidad
    const family = generateFamily(unit.id, familyType)
    
    // Agregar personas
    family.forEach((person, personIndex) => {
      const newPerson = {
        ...person,
        id: personId
      }
      people.push(newPerson)
      
      // Agregar relación
      relationships.push({
        id: relationshipId,
        unit_id: unit.id,
        person_id: personId,
        relationship: person.relationship,
        residency_start_date: new Date(),
        residency_end_date: null,
        is_active: true,
        createdAt: new Date(),
        updatedAt: new Date()
      })
      
      personId++
      relationshipId++
    })
  })
  
  return { people, relationships }
}

// Generar todos los datos
function generateAllData() {
  const units = generateUnits()
  const { people, relationships } = generatePeopleAndRelationships()
  
  return {
    units,
    people,
    relationships,
    summary: {
      totalUnits: units.length,
      totalPeople: people.length,
      totalRelationships: relationships.length,
      distribution: {
        singlePerson: Math.round(units.length * OCCUPATION_DISTRIBUTION.singlePerson),
        couple: Math.round(units.length * OCCUPATION_DISTRIBUTION.couple),
        threePeople: Math.round(units.length * OCCUPATION_DISTRIBUTION.threePeople),
        fourPeople: Math.round(units.length * OCCUPATION_DISTRIBUTION.fourPeople)
      }
    }
  }
}

// Ejecutar y mostrar preview
const sampleData = generateAllData()

console.log('=== PREVIEW DE DATOS DEL CONJUNTO RESIDENCIAL ===')
console.log('')
console.log('📊 RESUMEN:')
console.log(`- Total de unidades: ${sampleData.summary.totalUnits}`)
console.log(`- Total de personas: ${sampleData.summary.totalPeople}`)
console.log(`- Total de relaciones: ${sampleData.summary.totalRelationships}`)
console.log('')
console.log('👥 DISTRIBUCIÓN DE FAMILIAS:')
console.log(`- 1 persona: ${sampleData.summary.distribution.singlePerson} unidades`)
console.log(`- 2 personas (parejas): ${sampleData.summary.distribution.couple} unidades`)
console.log(`- 3 personas: ${sampleData.summary.distribution.threePeople} unidades`)
console.log(`- 4 personas: ${sampleData.summary.distribution.fourPeople} unidades`)
console.log('')
console.log('🏢 MUESTRA DE UNIDADES (primeras 10):')
sampleData.units.slice(0, 10).forEach(unit => {
  console.log(`- ${unit.tower_block} Apt ${unit.apartment_number} | ${unit.area}m² | ${unit.status}`)
})
console.log('')
console.log('👤 MUESTRA DE PERSONAS (primeras 10):')
sampleData.people.slice(0, 10).forEach(person => {
  console.log(`- ${person.first_name} ${person.last_name} | ${person.document_type}: ${person.document_number} | ${person.is_owner ? 'Propietario' : 'Arrendatario'}`)
})
console.log('')
console.log('🔗 MUESTRA DE RELACIONES (primeras 10):')
sampleData.relationships.slice(0, 10).forEach(rel => {
  const person = sampleData.people.find(p => p.id === rel.person_id)
  const unit = sampleData.units.find(u => u.id === rel.unit_id)
  console.log(`- ${person?.first_name} ${person?.last_name} → ${unit?.tower_block} Apt ${unit?.apartment_number} (${rel.relationship})`)
})

export { generateAllData }
