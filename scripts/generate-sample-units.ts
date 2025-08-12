import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const sampleUnits = [
  {
    tower_block: 'Torre A',
    apartment_number: '101',
    area: 85.5,
    status: 'OCCUPIED' as const,
    parking_space_1: 'P-A-101',
    parking_space_2: 'P-A-102',
    storage_number: 'D-A-101'
  },
  {
    tower_block: 'Torre A',
    apartment_number: '102',
    area: 95.0,
    status: 'VACANT' as const,
    parking_space_1: 'P-A-103',
    parking_space_2: null,
    storage_number: 'D-A-102'
  },
  {
    tower_block: 'Torre A',
    apartment_number: '201',
    area: 120.0,
    status: 'FOR_RENT' as const,
    parking_space_1: 'P-A-201',
    parking_space_2: 'P-A-202',
    storage_number: 'D-A-201'
  },
  {
    tower_block: 'Torre A',
    apartment_number: '202',
    area: 110.5,
    status: 'FOR_SALE' as const,
    parking_space_1: 'P-A-203',
    parking_space_2: null,
    storage_number: 'D-A-202'
  },
  {
    tower_block: 'Torre A',
    apartment_number: '301',
    area: 140.0,
    status: 'UNDER_MAINTENANCE' as const,
    parking_space_1: 'P-A-301',
    parking_space_2: 'P-A-302',
    storage_number: 'D-A-301'
  },
  {
    tower_block: 'Torre B',
    apartment_number: '101',
    area: 90.0,
    status: 'OCCUPIED' as const,
    parking_space_1: 'P-B-101',
    parking_space_2: null,
    storage_number: 'D-B-101'
  },
  {
    tower_block: 'Torre B',
    apartment_number: '102',
    area: 100.0,
    status: 'OCCUPIED' as const,
    parking_space_1: 'P-B-102',
    parking_space_2: 'P-B-103',
    storage_number: 'D-B-102'
  },
  {
    tower_block: 'Torre B',
    apartment_number: '201',
    area: 125.0,
    status: 'VACANT' as const,
    parking_space_1: 'P-B-201',
    parking_space_2: null,
    storage_number: 'D-B-201'
  },
  {
    tower_block: 'Torre B',
    apartment_number: '202',
    area: 115.5,
    status: 'FOR_RENT' as const,
    parking_space_1: 'P-B-202',
    parking_space_2: 'P-B-203',
    storage_number: 'D-B-202'
  },
  {
    tower_block: 'Torre C',
    apartment_number: '101',
    area: 95.0,
    status: 'OCCUPIED' as const,
    parking_space_1: 'P-C-101',
    parking_space_2: null,
    storage_number: 'D-C-101'
  },
  {
    tower_block: 'Torre C',
    apartment_number: '102',
    area: 105.0,
    status: 'FOR_SALE' as const,
    parking_space_1: 'P-C-102',
    parking_space_2: 'P-C-103',
    storage_number: 'D-C-102'
  },
  {
    tower_block: 'Torre C',
    apartment_number: '201',
    area: 130.0,
    status: 'OCCUPIED' as const,
    parking_space_1: 'P-C-201',
    parking_space_2: null,
    storage_number: 'D-C-201'
  },
  {
    tower_block: 'Torre C',
    apartment_number: '202',
    area: 120.5,
    status: 'VACANT' as const,
    parking_space_1: 'P-C-202',
    parking_space_2: 'P-C-203',
    storage_number: 'D-C-202'
  },
  {
    tower_block: 'Torre D',
    apartment_number: '101',
    area: 88.0,
    status: 'UNDER_MAINTENANCE' as const,
    parking_space_1: 'P-D-101',
    parking_space_2: null,
    storage_number: 'D-D-101'
  },
  {
    tower_block: 'Torre D',
    apartment_number: '102',
    area: 98.0,
    status: 'OCCUPIED' as const,
    parking_space_1: 'P-D-102',
    parking_space_2: 'P-D-103',
    storage_number: 'D-D-102'
  }
]

async function generateSampleUnits() {
  try {
    console.log('Generando unidades de ejemplo...')
    
    // Limpiar unidades existentes
    await prisma.unit.deleteMany()
    console.log('Unidades existentes eliminadas')
    
    // Crear nuevas unidades
    const createdUnits = await prisma.unit.createMany({
      data: sampleUnits
    })
    
    console.log(`${createdUnits.count} unidades creadas exitosamente`)
    
    // Mostrar algunas unidades creadas
    const units = await prisma.unit.findMany({
      take: 5,
      orderBy: { tower_block: 'asc' }
    })
    
    console.log('\nPrimeras 5 unidades creadas:')
    units.forEach(unit => {
      console.log(`- ${unit.tower_block} ${unit.apartment_number} (${unit.status})`)
    })
    
  } catch (error) {
    console.error('Error generando unidades de ejemplo:', error)
  } finally {
    await prisma.$disconnect()
  }
}

generateSampleUnits()
