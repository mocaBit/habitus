import { PrismaClient } from '@prisma/client'
import { generateAllData } from './generate-sample-data'

const prisma = new PrismaClient()

async function seedDatabase() {
  try {
    console.log('🌱 Iniciando proceso de seed de la base de datos...')
    console.log('')
    
    // Generar todos los datos
    console.log('📊 Generando datos de muestra...')
    const data = generateAllData()
    
    console.log(`✅ Datos generados:`)
    console.log(`   - ${data.summary.totalUnits} unidades`)
    console.log(`   - ${data.summary.totalPeople} personas`)
    console.log(`   - ${data.summary.totalRelationships} relaciones`)
    console.log('')
    
    // Limpiar base de datos existente (opcional)
    console.log('🧹 Limpiando datos existentes...')
    await prisma.unitResident.deleteMany()
    await prisma.person.deleteMany()
    await prisma.unit.deleteMany()
    console.log('✅ Datos existentes eliminados')
    console.log('')
    
    // Insertar unidades
    console.log('🏢 Insertando unidades...')
    const units = await prisma.unit.createMany({
      data: data.units.map(unit => ({
        tower_block: unit.tower_block,
        apartment_number: unit.apartment_number,
        area: unit.area,
        status: unit.status,
        acquisition_date: unit.acquisition_date,
        parking_space_1: unit.parking_space_1,
        parking_space_2: unit.parking_space_2,
        storage_number: unit.storage_number
      })),
      skipDuplicates: true
    })
    console.log(`✅ ${units.count} unidades insertadas`)
    console.log('')
    
    // Insertar personas
    console.log('👤 Insertando personas...')
    const people = await prisma.person.createMany({
      data: data.people.map(person => ({
        first_name: person.first_name,
        last_name: person.last_name,
        document_type: person.document_type,
        document_number: person.document_number,
        birth_date: person.birth_date,
        mobile_phone: person.mobile_phone,
        landline_phone: person.landline_phone,
        email: person.email,
        is_owner: person.is_owner,
        is_resident: person.is_resident,
        is_tenant: person.is_tenant
      })),
      skipDuplicates: true
    })
    console.log(`✅ ${people.count} personas insertadas`)
    console.log('')
    
    // Obtener las unidades y personas insertadas para crear las relaciones
    console.log('🔍 Obteniendo unidades y personas para crear relaciones...')
    const insertedUnits = await prisma.unit.findMany({
      orderBy: { id: 'asc' }
    })
    const insertedPeople = await prisma.person.findMany({
      orderBy: { id: 'asc' }
    })
    
    // Crear relaciones
    console.log('🔗 Creando relaciones unidad-persona...')
    const relationships = []
    
    for (let i = 0; i < data.relationships.length; i++) {
      const rel = data.relationships[i]
      const unit = insertedUnits.find(u => 
        u.tower_block === data.units[rel.unit_id - 1].tower_block && 
        u.apartment_number === data.units[rel.unit_id - 1].apartment_number
      )
      const person = insertedPeople.find(p => 
        p.first_name === data.people[rel.person_id - 1].first_name &&
        p.last_name === data.people[rel.person_id - 1].last_name &&
        p.document_number === data.people[rel.person_id - 1].document_number
      )
      
      if (unit && person) {
        relationships.push({
          unit_id: unit.id,
          person_id: person.id,
          relationship: rel.relationship,
          residency_start_date: rel.residency_start_date,
          residency_end_date: rel.residency_end_date,
          is_active: rel.is_active
        })
      }
    }
    
    // Insertar relaciones en lotes
    const batchSize = 100
    for (let i = 0; i < relationships.length; i += batchSize) {
      const batch = relationships.slice(i, i + batchSize)
      await prisma.unitResident.createMany({
        data: batch,
        skipDuplicates: true
      })
    }
    
    console.log(`✅ ${relationships.length} relaciones creadas`)
    console.log('')
    
    // Verificar datos insertados
    console.log('📊 Verificando datos insertados...')
    const totalUnits = await prisma.unit.count()
    const totalPeople = await prisma.person.count()
    const totalRelationships = await prisma.unitResident.count()
    
    console.log('✅ Verificación completada:')
    console.log(`   - Unidades: ${totalUnits}`)
    console.log(`   - Personas: ${totalPeople}`)
    console.log(`   - Relaciones: ${totalRelationships}`)
    console.log('')
    
    // Mostrar estadísticas
    console.log('📈 Estadísticas del conjunto residencial:')
    const occupiedUnits = await prisma.unit.count({ where: { status: 'OCCUPIED' } })
    const vacantUnits = await prisma.unit.count({ where: { status: 'VACANT' } })
    const forRentUnits = await prisma.unit.count({ where: { status: 'FOR_RENT' } })
    const forSaleUnits = await prisma.unit.count({ where: { status: 'FOR_SALE' } })
    
    console.log(`   - Unidades habitadas: ${occupiedUnits}`)
    console.log(`   - Unidades desocupadas: ${vacantUnits}`)
    console.log(`   - Unidades en alquiler: ${forRentUnits}`)
    console.log(`   - Unidades en venta: ${forSaleUnits}`)
    console.log('')
    
    const owners = await prisma.person.count({ where: { is_owner: true } })
    const tenants = await prisma.person.count({ where: { is_tenant: true } })
    
    console.log(`   - Propietarios: ${owners}`)
    console.log(`   - Arrendatarios: ${tenants}`)
    console.log('')
    
    console.log('🎉 ¡Seed de la base de datos completado exitosamente!')
    console.log('')
    console.log('💡 Próximos pasos:')
    console.log('   1. Verificar datos en Prisma Studio: npx prisma studio')
    console.log('   2. Probar las API routes: GET /api/units, GET /api/personas')
    console.log('   3. Desarrollar la interfaz de usuario')
    
  } catch (error) {
    console.error('❌ Error durante el seed de la base de datos:', error)
    throw error
  } finally {
    await prisma.$disconnect()
  }
}

// Ejecutar el seed
seedDatabase()
  .then(() => {
    console.log('✅ Proceso completado')
    process.exit(0)
  })
  .catch((error) => {
    console.error('❌ Error:', error)
    process.exit(1)
  })
