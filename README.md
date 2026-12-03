# Forno Italiano

PWA de una pizzería artesanal, desarrollada con Next.js y Supabase. Incluye inicio de sesión, catálogo, página de contacto, iconos de instalación y un service worker para navegar sin conexión por páginas disponibles en caché.

## Desarrollo local

1. Instala las dependencias con `pnpm install --frozen-lockfile`.
2. Define `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` en `.env.local` para conectar tu proyecto de Supabase.
3. Ejecuta `pnpm dev` y abre `http://localhost:3000`.

## Instalación y modo sin conexión

Ejecuta `pnpm build` y `pnpm start`. Abre la aplicación con conexión para registrar el service worker, visita la página que quieras comprobar y después prueba a recargarla sin conexión. Usa la opción de instalación del navegador para añadir la aplicación.
