# Enlace Escolar

Sitio institucional de **Enlace Escolar** (`enlaceescolar.cl`), consultora que imparte talleres socioeducativos para colegios particulares pagados en Santiago. El sitio presenta la oferta formativa, las acreditaciones del equipo relator, los entregables del servicio y un generador de cotización.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS + shadcn/ui
- Supabase (catálogo de talleres y solicitudes de cotización)
- Resend (notificación interna de cada solicitud)

## Cómo ejecutarlo en local

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000). Si las variables de entorno no están definidas, el formulario usa el catálogo de muestra y acepta solicitudes en modo demostración.

## Base de datos

1. Cree un proyecto en [Supabase](https://supabase.com).
2. Abra el SQL Editor y ejecute `supabase/schema.sql`.
3. Copie la URL del proyecto, la clave anónima (o publishable) y la service role key a las variables de entorno.

La tabla `workshops` es de lectura pública solo para talleres activos. `quote_requests` no tiene lectura pública: el backend inserta con `SUPABASE_SERVICE_ROLE_KEY`.

## Variables de entorno

| Variable | Uso |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | URL del proyecto Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Clave pública para leer talleres activos |
| `SUPABASE_SERVICE_ROLE_KEY` | Clave de servidor para insertar solicitudes |
| `RESEND_API_KEY` | Envío de la notificación interna |
| `RESEND_FROM_EMAIL` | Remitente, por ejemplo `Enlace Escolar <no-reply@enlaceescolar.cl>` |
| `RESEND_NOTIFY_EMAIL` | Destinatario de la notificación. Por defecto `jdiaz@dreamco.cl` |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | ID de medición de Google Analytics 4. Si no está definido, el sitio usa `G-89QHHY4JCW` |

Cada solicitud válida se guarda en `quote_requests` y se notifica por correo. Si el aviso no sale, la solicitud igual queda registrada.

## Google Analytics 4

El sitio carga GA4 directo, sin Google Tag Manager, con el ID `G-89QHHY4JCW`. Hoy no hay banner de cookies, así que Consent Mode queda preparado en `src/lib/analytics.ts` y la medición está activa.

Para activar un banner más adelante:

1. Cambie `CONSENT_BANNER_ENABLED` a `true` en `src/lib/analytics.ts`. Eso deja `analytics_storage`, `ad_storage`, `ad_user_data` y `ad_personalization` en `denied` hasta que exista consentimiento.
2. Muestre un banner y llame `updateAnalyticsConsent(true)` solo cuando la persona acepte, o `updateAnalyticsConsent(false)` si rechaza.
3. No active cookies de analítica antes de esa aceptación.

Para validar, abra GA4 en Tiempo real o DebugView y visite `/`, `/talleres-para-docentes`, `/talleres-para-apoderados` y `/talleres-para-estudiantes`.

## Despliegue en Vercel

El sitio de producción está en [https://enlace-escolar.vercel.app](https://enlace-escolar.vercel.app).

1. El proyecto de Vercel usa Next.js y el comando de build `npm run build`.
2. Las variables de entorno de Production, Preview y Development incluyen la URL y la clave pública de Supabase, además de las claves de Resend.
3. Verifique el dominio `enlaceescolar.cl` en Resend antes de usar `RESEND_FROM_EMAIL` con ese dominio y de notificar a `jdiaz@dreamco.cl`.
4. Asocie el dominio `enlaceescolar.cl` en el proyecto de Vercel cuando el dominio tenga DNS público.

Sin esas variables, Vercel publica el sitio, pero el cotizador opera con datos de muestra y no envía correos.

## Logos

Los archivos de `public/logos/` son placeholders. Reemplácelos por los PNG o SVG oficiales de SUPEREDUC, Agencia de Calidad de la Educación y UNICEF Agora, conservando los mismos nombres de archivo.
