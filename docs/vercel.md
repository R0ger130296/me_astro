# Astro y NestJS en el mismo proyecto Vercel

## Qué estaba faltando

La configuración anterior solo ejecutaba el build estático de Astro. Vercel no ejecuta el Dockerfile de `backend/` automáticamente. Ahora `api/[...path].js` es la entrada de una función Node.js que sirve NestJS bajo `/api/v1`.

El comando de instalación ejecuta `npm ci` en la raíz y en `backend/`. El build compila NestJS con sus metadatos de inyección de dependencias y luego verifica y genera Astro. La función reutiliza la aplicación entre peticiones concurrentes, no abre un puerto y responde 503 sin detalles sensibles si no puede inicializarse. El servidor local y Docker siguen usando `backend/src/main.ts`.

## Configuración del proyecto

En Vercel → me-astro → Settings:

- Root Directory: raíz del repositorio, no `backend/`.
- Framework Preset: Astro.
- Node.js: 24.x.
- Install Command: usar `vercel.json` (`npm ci && npm --prefix backend ci`).
- Build Command: usar `vercel.json` (`npm run vercel-build`).
- Output Directory: `dist`, predeterminado de Astro.

El próximo despliegue debe mostrar la función `api/[...path]`, además de las páginas estáticas. No se ha desplegado automáticamente con solo editar los archivos locales: los cambios deben llegar al repositorio conectado o enviarse mediante Vercel CLI.

## Servicios externos necesarios

PostgreSQL y Keycloak deben ser accesibles por red desde Vercel y el navegador. `localhost:5433` y `localhost:9090` sirven solo para desarrollo. Docker Compose no publica estos servicios en Vercel.

Configura estas variables en Production (y valores independientes en Preview si lo utilizarás):

| Variable | Valor |
| --- | --- |
| `DATABASE_URL` | Conexión PostgreSQL alojada, preferiblemente endpoint con pooling y TLS |
| `KEYCLOAK_ISSUER` | `https://auth.tu-dominio.com/realms/portfolio` |
| `KEYCLOAK_AUDIENCE` | `portfolio-api` |
| `CORS_ORIGINS` | `https://me-astro-alpha.vercel.app` o tus orígenes exactos separados por coma |
| `PUBLIC_KEYCLOAK_URL` | `https://auth.tu-dominio.com` |
| `PUBLIC_KEYCLOAK_REALM` | `portfolio` |
| `PUBLIC_KEYCLOAK_CLIENT_ID` | `portfolio-admin` |
| `PUBLIC_API_URL` | `/api/v1`, o dejar sin configurar |

Vercel proporciona `NODE_ENV=production`. Nunca copies secretos a variables `PUBLIC_*`. El pool de la API limita cada instancia a tres conexiones; el total aumenta al escalar, por eso se recomienda un pool externo.

## Preparar Keycloak y CSP

Importa el realm siguiendo [administracion.md](administracion.md). En el cliente `portfolio-admin`, configura exactamente:

- Valid Redirect URIs: `https://me-astro-alpha.vercel.app/admin/`.
- Web Origins: `https://me-astro-alpha.vercel.app`.
- Valid Post Logout Redirect URIs: `https://me-astro-alpha.vercel.app/admin/`.

Asigna a tu usuario el rol de cliente `portfolio-api / portfolio-admin`.

Antes de desplegar, permite el dominio real de Keycloak en la política de seguridad:

```powershell
$env:PUBLIC_KEYCLOAK_URL = 'https://auth.tu-dominio.com'
$env:PUBLIC_API_URL = '/api/v1'
node tools/configure-admin-csp.mjs
```

Guarda el cambio generado en `vercel.json`. Las peticiones a la API son del mismo origen; solo Keycloak necesita el origen externo. No uses un comodín para resolver un bloqueo de CSP. El generador también añade `no-store` a la administración.

## Migraciones y contenido

Ejecuta `npm --prefix backend run migrate` desde un entorno seguro con `DATABASE_URL` apuntando a la base alojada. Debe hacerse una vez antes de servir tráfico y en futuros releases con migraciones. No se ejecuta automáticamente en cada invocación ni en cada build de preview.

Entra a `/admin/` e importa tus proyectos. Para que el sitio estático consuma los publicados, configura `PORTFOLIO_API_URL=https://me-astro-alpha.vercel.app/api/v1` **después del primer despliegue funcional**. El build consulta la versión ya desplegada: no puede llamar a una función del nuevo despliegue que todavía no existe. Guarda/publica contenido y genera otro despliegue para actualizar las páginas. Si usas Deployment Protection en Preview, evita apuntar el build a una API protegida sin un mecanismo autorizado de acceso.

## Comprobar el resultado

1. `/api/v1/health` → 200 con base configurada y migrada; 503 indica problemas de configuración/base, no ausencia de función.
2. `/api/v1/admin/projects` sin sesión → 401.
3. `/admin/` → Keycloak → listado privado con rol correcto.
4. Crear borrador → ausente de `/api/v1/projects`; publicar → presente.
5. Nuevo build → listado público y detalle actualizados.

Una respuesta 404 HTML para `/api/v1/health` indica que el despliegue aún no incluye la función. Revisa que los cambios estén enviados y que Vercel use los comandos de este repositorio.

Referencias oficiales: [Node.js Functions](https://vercel.com/docs/functions/runtimes/node-js), [NestJS en Vercel](https://vercel.com/docs/frameworks/backend/nestjs).
