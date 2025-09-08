# Basic Supabase Configuration with Prisma

This project is configured to use Supabase as a PostgreSQL database with Prisma as ORM. This is a basic configuration with a complete resident management data model.

## Steps to configure Supabase

### 1. Create a Supabase project

1. Go to [supabase.com](https://supabase.com) and create an account
2. Create a new project
3. Note down the project URL and API keys

### 2. Configure environment variables

Create a `.env` file in the project root with the following variables:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Database URL for Prisma (Supabase PostgreSQL)
DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres"

# Optional: Supabase Service Role Key (for admin operations)
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

### 3. Get the database URL

1. In your Supabase project, go to Settings > Database
2. Copy the "Connection string" and replace `[YOUR-PASSWORD]` with your database password
3. Paste this URL in the `DATABASE_URL` variable in your `.env` file

### 4. Generate Prisma client and run migrations

```bash
# Generate Prisma client
npx prisma generate

# Create and apply migrations to the database
npx prisma migrate dev --name init_residentes
```

## Data Model

This project includes a complete resident management system with three main entities:

### 1. Units (Unidades)
Represents physical properties within the residential complex (apartments, houses, etc.)

### 2. People (Personas)
Stores all information about people, whether residents or owners

### 3. Unit Residents (Residentes_Unidades)
Junction table that manages the "many-to-many" relationship between people and units

For detailed information about the data model, see [RESIDENTES_MODEL.md](./RESIDENTES_MODEL.md)

## Configuration files

### `prisma/schema.prisma`
Complete Prisma schema with resident management models:

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// Resident management models
model Unidad { ... }
model Persona { ... }
model ResidenteUnidad { ... }

// Enums
enum EstadoUnidad { ... }
enum TipoDocumento { ... }
enum RelacionUnidad { ... }
```

### `src/lib/supabase.ts`
Configured Supabase client:

```typescript
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
```

### `src/lib/prisma.ts`
Optimized Prisma client for development:

```typescript
import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
```

### `src/lib/db.ts`
Complete database functions for resident management:

```typescript
import { prisma } from './prisma'

// Unit functions
export async function createUnidad(data) { ... }
export async function getUnidades() { ... }
// ... more functions

// Person functions
export async function createPersona(data) { ... }
export async function getPersonas() { ... }
// ... more functions

// Resident-Unit relationship functions
export async function createResidenteUnidad(data) { ... }
export async function getResidentesUnidad(id_unidad) { ... }
// ... more functions
```

## API Routes

The project includes ready-to-use API routes:

### `/api/unidades`
- `GET` - Get all units or available units
- `POST` - Create a new unit

### `/api/personas`
- `GET` - Get all people, owners, residents, or search by name
- `POST` - Create a new person

## Basic usage

### Connect with Supabase
```typescript
import { supabase } from '@/lib/supabase'

// Use Supabase client
const { data, error } = await supabase
  .from('your_table')
  .select('*')
```

### Connect with Prisma
```typescript
import { createUnidad, getPersonas } from '@/lib/db'

// Create a new unit
const unidad = await createUnidad({
  torre_bloque: "Torre A",
  numero_apto_casa: "101",
  area: 85.5,
  estado: "HABITADA"
})

// Get all people
const personas = await getPersonas()
```

### Use API routes
```typescript
// Get all units
const response = await fetch('/api/unidades')
const unidades = await response.json()

// Create a new person
const persona = await fetch('/api/personas', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    primer_nombre: "Juan",
    apellidos: "Pérez",
    tipo_documento: "CC",
    numero_documento: "12345678"
  })
})
```

## Useful commands

```bash
# Generate Prisma client
npx prisma generate

# Create a new migration
npx prisma migrate dev --name nombre_migracion

# Apply migrations in production
npx prisma migrate deploy

# View database in browser
npx prisma studio

# Reset database (development only)
npx prisma migrate reset
```

## Next steps

1. Configure your Supabase database
2. Run migrations: `npx prisma migrate dev --name init_residentes`
3. Start using the API routes
4. Develop the user interface
5. Add more features as needed

## Important notes

1. **Security**: Never commit Supabase keys to the repository
2. **Environment variables**: Make sure `.env` is in `.gitignore`
3. **Migrations**: Always run migrations after changing the schema
4. **Types**: Prisma automatically generates TypeScript types for your models
5. **Data model**: See [RESIDENTES_MODEL.md](./RESIDENTES_MODEL.md) for complete documentation
