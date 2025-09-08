# Configuración de GitHub OAuth

Esta guía te ayudará a configurar la autenticación con GitHub en la aplicación Habitus.

## Paso 1: Crear una Aplicación OAuth en GitHub

1. Ve a [GitHub Developer Settings](https://github.com/settings/developers)
2. Haz clic en "New OAuth App"
3. Completa la información:
   - **Application name**: `Habitus` (o el nombre que prefieras)
   - **Homepage URL**: `http://localhost:3000` (para desarrollo local)
   - **Application description**: Descripción opcional de tu aplicación
   - **Authorization callback URL**: `http://localhost:3000/api/auth/callback/github`

4. Haz clic en "Register application"

## Paso 2: Obtener las Credenciales

Después de crear la aplicación, obtendrás:
- **Client ID**: Se muestra inmediatamente
- **Client Secret**: Haz clic en "Generate a new client secret"

⚠️ **Importante**: Guarda el Client Secret inmediatamente, no podrás verlo de nuevo.

## Paso 3: Configurar Variables de Entorno

Agrega las siguientes variables a tu archivo `.env.local`:

```env
# GitHub OAuth
GITHUB_CLIENT_ID=tu_github_client_id_aquí
GITHUB_CLIENT_SECRET=tu_github_client_secret_aquí
```

## Paso 4: Para Producción

Cuando despliegues a producción, necesitarás:

1. Crear una nueva OAuth App en GitHub con la URL de producción
2. Actualizar las URLs:
   - **Homepage URL**: `https://tu-dominio.com`
   - **Authorization callback URL**: `https://tu-dominio.com/api/auth/callback/github`
3. Configurar las variables de entorno en tu plataforma de despliegue

## Verificación

Una vez configurado correctamente:
1. Reinicia tu servidor de desarrollo (`npm run dev`)
2. Ve a la página de inicio de sesión (`/auth/signin`)
3. Deberías ver el botón "GitHub" disponible
4. Al hacer clic, serás redirigido a GitHub para autorizar la aplicación

## Permisos

Por defecto, la aplicación solicitará acceso a:
- Información básica del perfil (nombre, email, avatar)
- Dirección de email (necesaria para crear la cuenta de usuario)

## Solución de Problemas

### Error: "OAuth App not found"
- Verifica que el `GITHUB_CLIENT_ID` sea correcto
- Asegúrate de que la aplicación OAuth esté activa en GitHub

### Error: "The redirect_uri MUST match the registered callback URL"
- Verifica que la **Authorization callback URL** en GitHub sea exactamente: `http://localhost:3000/api/auth/callback/github`
- Para producción, debe ser: `https://tu-dominio.com/api/auth/callback/github`

### Error: "Bad verification code"
- Verifica que el `GITHUB_CLIENT_SECRET` sea correcto
- El secret debe ser recién generado y copiado correctamente

## Seguridad

- **Nunca** commitas las variables de entorno al repositorio
- Usa `.env.local` para desarrollo local
- En producción, usa las variables de entorno de tu plataforma de despliegue
- Regenera el Client Secret si sospechas que ha sido comprometido