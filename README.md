# Delaterra

Marketplace académico que conecta agricultores de Michoacán con negocios compradores.

## Requisitos

- Node.js 24
- npm
- PostgreSQL en Neon con las migraciones del proyecto aplicadas.

## Desarrollo local

```bash
npm install
cp .env.example .env.local
npm run dev
```

Completa las variables de entorno antes de iniciar la aplicación.

## Variables de entorno

| Variable | Descripción |
|---|---|
| `DATABASE_URL` | Cadena de conexión PostgreSQL de Neon. |
| `BETTER_AUTH_SECRET` | Secreto aleatorio y privado usado por Better Auth. |
| `BETTER_AUTH_URL` | URL base de la aplicación. En producción, usa el dominio asignado por Vercel. |
| `NEXT_PUBLIC_APP_URL` | URL pública de la aplicación. En producción, usa el dominio asignado por Vercel. |

No subas `.env.local`, secretos ni credenciales al repositorio.

## Producción en Vercel

1. Importa `Owyni/delaterra` en Vercel.
2. Selecciona la rama `master`.
3. Conserva los valores predeterminados de Next.js para Build Command y Output Directory.
4. Configura las cuatro variables anteriores en Production, Preview y Development según corresponda.
5. En producción, usa la URL HTTPS de tu dominio Vercel en `BETTER_AUTH_URL` y `NEXT_PUBLIC_APP_URL`.
6. Despliega y prueba registro, inicio de sesión, catálogo y flujo de pedidos.

El despliegue no ejecuta migraciones automáticamente. La base de Neon debe tener previamente las migraciones del repositorio aplicadas.

## Autenticación de esta versión

El registro e inicio de sesión no requieren verificación de correo. Se mantiene la autenticación mediante contraseña y la comprobación de que la cuenta esté activa.

La recuperación de contraseña requiere configurar un proveedor de correo antes de utilizar esa función en producción.

## Build local

```bash
npm run build
```
