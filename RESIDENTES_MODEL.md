# Modelo de Datos para Gestión de Residentes

Este documento describe el modelo de datos implementado para la gestión de residentes en conjuntos residenciales usando Prisma y Supabase.

## Estructura del Modelo

### 1. Tabla: `Unidades` (unidades)

Representa las propiedades físicas dentro del conjunto residencial.

| Campo | Tipo | Descripción | Requerido |
|-------|------|-------------|-----------|
| `id_unidad` | `Int` | Identificador único (PK) | ✅ |
| `torre_bloque` | `String` | Número o nombre de la torre/bloque | ✅ |
| `numero_apto_casa` | `String` | Número del apartamento o casa | ✅ |
| `area` | `Decimal` | Área en metros cuadrados | ❌ |
| `estado` | `EstadoUnidad` | Estado de la unidad | ❌ (default: HABITADA) |
| `fecha_adquisicion` | `DateTime` | Fecha de compra de la unidad | ❌ |
| `parqueadero_1` | `String` | Número del primer parqueadero | ❌ |
| `parqueadero_2` | `String` | Número del segundo parqueadero | ❌ |
| `numero_deposito` | `String` | Número del depósito | ❌ |
| `createdAt` | `DateTime` | Fecha de creación | ✅ (auto) |
| `updatedAt` | `DateTime` | Fecha de última actualización | ✅ (auto) |

### 2. Tabla: `Personas` (personas)

Almacena toda la información de las personas, sean residentes o propietarios.

| Campo | Tipo | Descripción | Requerido |
|-------|------|-------------|-----------|
| `id_persona` | `Int` | Identificador único (PK) | ✅ |
| `primer_nombre` | `String` | Primer nombre | ✅ |
| `apellidos` | `String` | Apellidos completos | ✅ |
| `tipo_documento` | `TipoDocumento` | Tipo de identificación | ✅ |
| `numero_documento` | `String` | Número de identificación único | ✅ |
| `fecha_nacimiento` | `DateTime` | Fecha de nacimiento | ❌ |
| `telefono_movil` | `String` | Número de teléfono celular | ❌ |
| `telefono_fijo` | `String` | Número de teléfono fijo | ❌ |
| `correo_electronico` | `String` | Correo electrónico de contacto | ❌ |
| `es_propietario` | `Boolean` | TRUE si es propietario | ❌ (default: false) |
| `es_residente` | `Boolean` | TRUE si vive en el conjunto | ❌ (default: false) |
| `es_arrendatario` | `Boolean` | TRUE si es arrendatario | ❌ (default: false) |
| `createdAt` | `DateTime` | Fecha de creación | ✅ (auto) |
| `updatedAt` | `DateTime` | Fecha de última actualización | ✅ (auto) |

### 3. Tabla: `Residentes_Unidades` (residentes_unidades)

Tabla de unión que gestiona la relación "muchos a muchos" entre personas y unidades.

| Campo | Tipo | Descripción | Requerido |
|-------|------|-------------|-----------|
| `id_residente_unidad` | `Int` | Identificador único (PK) | ✅ |
| `id_unidad` | `Int` | Clave foránea a Unidades | ✅ |
| `id_persona` | `Int` | Clave foránea a Personas | ✅ |
| `relacion` | `RelacionUnidad` | Relación con la unidad | ✅ |
| `fecha_inicio_residencia` | `DateTime` | Fecha de inicio de residencia | ✅ (default: now) |
| `fecha_fin_residencia` | `DateTime` | Fecha de fin de residencia | ❌ |
| `esta_activo` | `Boolean` | TRUE si sigue viviendo | ❌ (default: true) |
| `createdAt` | `DateTime` | Fecha de creación | ✅ (auto) |
| `updatedAt` | `DateTime` | Fecha de última actualización | ✅ (auto) |

## Enums Definidos

### EstadoUnidad
```typescript
enum EstadoUnidad {
  HABITADA
  DESOCUPADA
  EN_ALQUILER
  EN_VENTA
  EN_MANTENIMIENTO
}
```

### TipoDocumento
```typescript
enum TipoDocumento {
  CC
  CE
  PASAPORTE
  NIT
  EXTRANJERIA
}
```

### RelacionUnidad
```typescript
enum RelacionUnidad {
  PROPIETARIO
  ARRENDATARIO
  FAMILIAR
  DEPENDIENTE
  VISITANTE
}
```

## Relaciones

- **Unidad** ↔ **ResidenteUnidad**: Una unidad puede tener múltiples residentes (1:N)
- **Persona** ↔ **ResidenteUnidad**: Una persona puede vivir en múltiples unidades (1:N)
- **ResidenteUnidad** es la tabla de unión que permite la relación muchos a muchos

## Funciones Disponibles

### Unidades
- `createUnidad()` - Crear nueva unidad
- `getUnidades()` - Obtener todas las unidades
- `getUnidadById()` - Obtener unidad por ID
- `getUnidadWithResidentes()` - Obtener unidad con residentes activos
- `updateUnidad()` - Actualizar unidad
- `deleteUnidad()` - Eliminar unidad
- `getUnidadesDisponibles()` - Obtener unidades desocupadas

### Personas
- `createPersona()` - Crear nueva persona
- `getPersonas()` - Obtener todas las personas
- `getPersonaById()` - Obtener persona por ID
- `getPersonaByDocumento()` - Obtener persona por número de documento
- `getPersonaWithUnidades()` - Obtener persona con unidades activas
- `updatePersona()` - Actualizar persona
- `deletePersona()` - Eliminar persona
- `getPropietarios()` - Obtener solo propietarios
- `getResidentesActivos()` - Obtener solo residentes activos
- `buscarPersonaPorNombre()` - Buscar personas por nombre

### Residentes_Unidades
- `createResidenteUnidad()` - Crear relación persona-unidad
- `getResidentesUnidad()` - Obtener residentes de una unidad
- `getUnidadesPersona()` - Obtener unidades de una persona
- `updateResidenteUnidad()` - Actualizar relación
- `desactivarResidenteUnidad()` - Desactivar relación (marcar como inactiva)

## Ejemplos de Uso

### Crear una nueva unidad
```typescript
const unidad = await createUnidad({
  torre_bloque: "Torre A",
  numero_apto_casa: "101",
  area: 85.5,
  estado: "HABITADA",
  parqueadero_1: "P-101"
})
```

### Crear una nueva persona
```typescript
const persona = await createPersona({
  primer_nombre: "Juan",
  apellidos: "Pérez García",
  tipo_documento: "CC",
  numero_documento: "12345678",
  telefono_movil: "3001234567",
  correo_electronico: "juan.perez@email.com",
  es_propietario: true,
  es_residente: true
})
```

### Asignar persona a unidad
```typescript
const residenteUnidad = await createResidenteUnidad({
  id_unidad: 1,
  id_persona: 1,
  relacion: "PROPIETARIO",
  fecha_inicio_residencia: new Date()
})
```

### Obtener unidad con residentes
```typescript
const unidadConResidentes = await getUnidadWithResidentes(1)
console.log(`Unidad: ${unidadConResidentes.torre_bloque} ${unidadConResidentes.numero_apto_casa}`)
console.log("Residentes:")
unidadConResidentes.residentesUnidades.forEach(ru => {
  console.log(`- ${ru.persona.primer_nombre} ${ru.persona.apellidos} (${ru.relacion})`)
})
```

## Ventajas del Modelo

1. **Flexibilidad**: Permite que una persona sea propietaria sin vivir en la unidad
2. **Historial**: Mantiene registro de todas las relaciones persona-unidad
3. **Normalización**: Evita duplicación de datos
4. **Integridad**: Usa claves foráneas para mantener consistencia
5. **Escalabilidad**: Fácil de extender con nuevas funcionalidades

## Próximos Pasos

1. Configurar la base de datos en Supabase
2. Ejecutar las migraciones: `npx prisma migrate dev --name init_residentes`
3. Crear API routes para exponer las funciones
4. Desarrollar la interfaz de usuario
