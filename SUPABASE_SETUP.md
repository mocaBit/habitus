# Basic Supabase Configuration with Prisma

This project is configured to use Supabase as a PostgreSQL database with Prisma as ORM. This is a basic configuration without defined entities.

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

### 4. Generate Prisma client

```bash
# Generate Prisma client
npx prisma generate
```

## Configuration files

### `prisma/schema.prisma`
Basic Prisma schema configured for PostgreSQL:

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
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
Prisma client export:

```typescript
import { prisma } from './prisma'

// Export Prisma client for direct use
export { prisma }
```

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
import { prisma } from '@/lib/db'

// Use Prisma client directly
// Note: You'll need to define models in the schema first
```

## Useful commands

```bash
# Generate Prisma client
npx prisma generate

# View database in browser
npx prisma studio

# Create a migration (when you add models)
npx prisma migrate dev --name init
```

## Next steps

When you're ready to add entities:

1. Define your models in `prisma/schema.prisma`
2. Run `npx prisma generate` to update the client
3. Run `npx prisma migrate dev --name init` to create tables
4. Use the Prisma client in your code

## Important notes

1. **Security**: Never commit Supabase keys to the repository
2. **Environment variables**: Make sure `.env` is in `.gitignore`
3. **Connection**: The connection is configured but no tables are created until you define models
