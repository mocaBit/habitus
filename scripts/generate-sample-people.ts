import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const samplePeople = [
  {
    first_name: 'Juan',
    last_name: 'Pérez García',
    document_type: 'ID_CARD' as const,
    document_number: '12345678',
    birth_date: new Date('1985-03-15'),
    mobile_phone: '3001234567',
    landline_phone: '6012345678',
    email: 'juan.perez@email.com',
    is_owner: true,
    is_resident: true,
    is_tenant: false
  },
  {
    first_name: 'María',
    last_name: 'González López',
    document_type: 'ID_CARD' as const,
    document_number: '87654321',
    birth_date: new Date('1990-07-22'),
    mobile_phone: '3109876543',
    landline_phone: null,
    email: 'maria.gonzalez@email.com',
    is_owner: false,
    is_resident: true,
    is_tenant: true
  },
  {
    first_name: 'Carlos',
    last_name: 'Rodríguez Martínez',
    document_type: 'ID_CARD' as const,
    document_number: '11223344',
    birth_date: new Date('1978-11-08'),
    mobile_phone: '3155551234',
    landline_phone: '6015551234',
    email: 'carlos.rodriguez@email.com',
    is_owner: true,
    is_resident: false,
    is_tenant: false
  },
  {
    first_name: 'Ana',
    last_name: 'Herrera Silva',
    document_type: 'ID_CARD' as const,
    document_number: '55667788',
    birth_date: new Date('1992-04-12'),
    mobile_phone: '3201234567',
    landline_phone: null,
    email: 'ana.herrera@email.com',
    is_owner: false,
    is_resident: true,
    is_tenant: true
  },
  {
    first_name: 'Luis',
    last_name: 'Fernández Castro',
    document_type: 'ID_CARD' as const,
    document_number: '99887766',
    birth_date: new Date('1983-09-30'),
    mobile_phone: '3009876543',
    landline_phone: '6019876543',
    email: 'luis.fernandez@email.com',
    is_owner: true,
    is_resident: true,
    is_tenant: false
  },
  {
    first_name: 'Carmen',
    last_name: 'Vargas Ruiz',
    document_type: 'ID_CARD' as const,
    document_number: '44332211',
    birth_date: new Date('1987-12-05'),
    mobile_phone: '3151234567',
    landline_phone: null,
    email: 'carmen.vargas@email.com',
    is_owner: false,
    is_resident: true,
    is_tenant: true
  },
  {
    first_name: 'Roberto',
    last_name: 'Mendoza Torres',
    document_type: 'ID_CARD' as const,
    document_number: '66778899',
    birth_date: new Date('1980-06-18'),
    mobile_phone: '3209876543',
    landline_phone: '6013209876',
    email: 'roberto.mendoza@email.com',
    is_owner: true,
    is_resident: false,
    is_tenant: false
  },
  {
    first_name: 'Patricia',
    last_name: 'Jiménez Vega',
    document_type: 'ID_CARD' as const,
    document_number: '22334455',
    birth_date: new Date('1995-01-25'),
    mobile_phone: '3005551234',
    landline_phone: null,
    email: 'patricia.jimenez@email.com',
    is_owner: false,
    is_resident: true,
    is_tenant: true
  },
  {
    first_name: 'Miguel',
    last_name: 'Ortiz Morales',
    document_type: 'ID_CARD' as const,
    document_number: '77889900',
    birth_date: new Date('1988-08-14'),
    mobile_phone: '3159876543',
    landline_phone: '6013159876',
    email: 'miguel.ortiz@email.com',
    is_owner: true,
    is_resident: true,
    is_tenant: false
  },
  {
    first_name: 'Sofia',
    last_name: 'Reyes Paredes',
    document_type: 'ID_CARD' as const,
    document_number: '33445566',
    birth_date: new Date('1993-02-28'),
    mobile_phone: '3205551234',
    landline_phone: null,
    email: 'sofia.reyes@email.com',
    is_owner: false,
    is_resident: true,
    is_tenant: true
  },
  {
    first_name: 'David',
    last_name: 'Moreno Acosta',
    document_type: 'ID_CARD' as const,
    document_number: '88990011',
    birth_date: new Date('1986-10-03'),
    mobile_phone: '3001234567',
    landline_phone: '6013001234',
    email: 'david.moreno@email.com',
    is_owner: true,
    is_resident: false,
    is_tenant: false
  },
  {
    first_name: 'Laura',
    last_name: 'Díaz Valencia',
    document_type: 'ID_CARD' as const,
    document_number: '44556677',
    birth_date: new Date('1991-05-20'),
    mobile_phone: '3155551234',
    landline_phone: null,
    email: 'laura.diaz@email.com',
    is_owner: false,
    is_resident: true,
    is_tenant: true
  },
  {
    first_name: 'Andrés',
    last_name: 'Castro Rojas',
    document_type: 'ID_CARD' as const,
    document_number: '99001122',
    birth_date: new Date('1984-12-10'),
    mobile_phone: '3209876543',
    landline_phone: '6013209876',
    email: 'andres.castro@email.com',
    is_owner: true,
    is_resident: true,
    is_tenant: false
  },
  {
    first_name: 'Isabella',
    last_name: 'Gutiérrez Mejía',
    document_type: 'ID_CARD' as const,
    document_number: '55667788',
    birth_date: new Date('1994-07-07'),
    mobile_phone: '3005551234',
    landline_phone: null,
    email: 'isabella.gutierrez@email.com',
    is_owner: false,
    is_resident: true,
    is_tenant: true
  },
  {
    first_name: 'Fernando',
    last_name: 'López Restrepo',
    document_type: 'ID_CARD' as const,
    document_number: '11223344',
    birth_date: new Date('1982-04-16'),
    mobile_phone: '3151234567',
    landline_phone: '6013151234',
    email: 'fernando.lopez@email.com',
    is_owner: true,
    is_resident: false,
    is_tenant: false
  }
]

async function generateSamplePeople() {
  try {
    console.log('Generando personas de ejemplo...')
    
    // Limpiar personas existentes
    await prisma.person.deleteMany()
    console.log('Personas existentes eliminadas')
    
    // Crear nuevas personas
    const createdPeople = await prisma.person.createMany({
      data: samplePeople
    })
    
    console.log(`${createdPeople.count} personas creadas exitosamente`)
    
    // Mostrar algunas personas creadas
    const people = await prisma.person.findMany({
      take: 5,
      orderBy: { first_name: 'asc' }
    })
    
    console.log('\nPrimeras 5 personas creadas:')
    people.forEach(person => {
      console.log(`- ${person.first_name} ${person.last_name} (${person.document_number})`)
    })
    
  } catch (error) {
    console.error('Error generando personas de ejemplo:', error)
  } finally {
    await prisma.$disconnect()
  }
}

generateSamplePeople()
