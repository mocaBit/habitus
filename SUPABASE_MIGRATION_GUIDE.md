# Guía de Migración a Supabase

Esta guía te ayudará a configurar y migrar tu base de datos a Supabase.

## Paso 1: Crear Proyecto en Supabase

1. Ve a [supabase.com](https://supabase.com) y crea una cuenta
2. Crea un nuevo proyecto
3. Anota la siguiente información:
   - **Project URL** (ej: `https://your-project-ref.supabase.co`)
   - **Project Reference** (ej: `your-project-ref`)
   - **Database Password** (la que configuraste al crear el proyecto)

## Paso 2: Obtener las Credenciales

1. En tu proyecto de Supabase, ve a **Settings** > **Database**
2. En la sección "Connection string", copia la URL que aparece
3. Ve a **Settings** > **API** y copia:
   - **Project URL**
   - **anon public** key
   - **service_role** key (opcional, para operaciones admin)

## Paso 3: Configurar Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto con el siguiente contenido:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here

# Database URL for Prisma (Supabase PostgreSQL)
DATABASE_URL="postgresql://postgres:your-database-password@db.your-project-ref.supabase.co:5432/postgres"

# Optional: Supabase Service Role Key (for admin operations)
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
```

**Reemplaza los siguientes valores:**
- `your-project-ref` con tu Project Reference
- `your-database-password` con la contraseña de tu base de datos
- `your-anon-key-here` con tu anon public key
- `your-service-role-key-here` con tu service role key (opcional)

## Paso 4: Ejecutar la Migración

Una vez configurado el archivo `.env`, ejecuta los siguientes comandos:

```bash
# Generar el cliente de Prisma
npx prisma generate

# Crear y aplicar las migraciones
npx prisma migrate dev --name init_resident_management

# (Opcional) Ver la base de datos en el navegador
npx prisma studio
```

## Paso 5: Verificar la Migración

Después de la migración, deberías ver las siguientes tablas en tu base de datos:

1. **`units`** - Tabla de unidades residenciales
2. **`people`** - Tabla de personas
3. **`unit_residents`** - Tabla de relación entre unidades y personas
4. **`_prisma_migrations`** - Tabla de control de migraciones de Prisma

## Estructura de las Tablas

### Tabla `units`
- `id` (Primary Key)
- `tower_block` - Torre o bloque
- `apartment_number` - Número de apartamento
- `area` - Área en metros cuadrados
- `status` - Estado (OCCUPIED, VACANT, FOR_RENT, etc.)
- `acquisition_date` - Fecha de adquisición
- `parking_space_1` - Parqueadero 1
- `parking_space_2` - Parqueadero 2
- `storage_number` - Número de depósito
- `createdAt` - Fecha de creación
- `updatedAt` - Fecha de actualización

### Tabla `people`
- `id` (Primary Key)
- `first_name` - Primer nombre
- `last_name` - Apellidos
- `document_type` - Tipo de documento (ID_CARD, PASSPORT, etc.)
- `document_number` - Número de documento (único)
- `birth_date` - Fecha de nacimiento
- `mobile_phone` - Teléfono móvil
- `landline_phone` - Teléfono fijo
- `email` - Correo electrónico
- `is_owner` - Es propietario
- `is_resident` - Es residente
- `is_tenant` - Es arrendatario
- `createdAt` - Fecha de creación
- `updatedAt` - Fecha de actualización

### Tabla `unit_residents`
- `id` (Primary Key)
- `unit_id` (Foreign Key a units)
- `person_id` (Foreign Key a people)
- `relationship` - Relación (OWNER, TENANT, FAMILY_MEMBER, etc.)
- `residency_start_date` - Fecha de inicio de residencia
- `residency_end_date` - Fecha de fin de residencia
- `is_active` - Está activo
- `createdAt` - Fecha de creación
- `updatedAt` - Fecha de actualización

## Enums Definidos

### UnitStatus
- `OCCUPIED` - Habitada
- `VACANT` - Desocupada
- `FOR_RENT` - En alquiler
- `FOR_SALE` - En venta
- `UNDER_MAINTENANCE` - En mantenimiento

### DocumentType
- `ID_CARD` - Cédula de ciudadanía
- `FOREIGNER_ID` - Cédula de extranjería
- `PASSPORT` - Pasaporte
- `TAX_ID` - NIT
- `FOREIGNER_DOCUMENT` - Documento de extranjería

### UnitRelationship
- `OWNER` - Propietario
- `TENANT` - Arrendatario
- `FAMILY_MEMBER` - Familiar
- `DEPENDENT` - Dependiente
- `VISITOR` - Visitante

## Comandos Útiles

```bash
# Ver el estado de las migraciones
npx prisma migrate status

# Resetear la base de datos (solo desarrollo)
npx prisma migrate reset

# Generar tipos TypeScript
npx prisma generate

# Abrir Prisma Studio
npx prisma studio

# Ver logs de la base de datos
npx prisma db pull
```

## Solución de Problemas

### Error: "Can't reach database server"
- Verifica que la URL de la base de datos en `.env` sea correcta
- Asegúrate de que el proyecto de Supabase esté activo
- Verifica que la contraseña sea correcta

### Error: "Connection timeout"
- Verifica tu conexión a internet
- Asegúrate de que no haya restricciones de firewall

### Error: "Permission denied"
- Verifica que las credenciales sean correctas
- Asegúrate de usar la clave anon para operaciones básicas

## Próximos Pasos

Una vez completada la migración:

1. **Probar las API routes:**
   ```bash
   # GET /api/units
   # POST /api/units
   # GET /api/personas
   # POST /api/personas
   ```

2. **Crear datos de prueba:**
   - Usar Prisma Studio para agregar datos manualmente
   - O crear scripts de seed para datos de prueba

3. **Desarrollar la interfaz de usuario:**
   - Crear componentes React para gestionar unidades y personas
   - Implementar formularios para crear y editar registros

4. **Agregar autenticación:**
   - Configurar Supabase Auth
   - Proteger las rutas de la API

