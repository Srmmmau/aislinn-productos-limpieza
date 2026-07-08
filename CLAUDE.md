# Aislinn

Sitio de marketing de una sola página para Aislinn Productos de Limpieza, fabricante/distribuidor en Tlalnepantla, Edo. Méx. 100% estático, sin backend, sin catálogo ni carrito. El contacto se resuelve con WhatsApp, teléfono y correo.

## Commands

- `npm run dev` — Servidor de desarrollo
- `npm run build` — Build de producción
- `npm run preview` — Preview del build de producción
- `npx astro check` — Type-check de archivos `.astro`

## Tech Stack

Astro 5 + TypeScript + Tailwind CSS v4. Solo español (sin i18n) — es un proveedor B2B/B2C local sin necesidad de inglés.

## Architecture

- `src/content.ts` — Todo el copy tipado (categorías de producto, sectores, teléfonos, dirección). Nunca hardcodear texto de UI directo en un componente de sección.
- `src/components/layout/` — Header, Footer, BaseLayout (meta/OG/JSON-LD)
- `src/components/sections/` — Hero, About, Products (grid de categorías), Sectors, Contact
- `src/components/ui/` — Button, Logo (SVG inline, sin archivo de imagen), CategoryIcon (SVGs por categoría), WhatsAppFloatingButton
- `src/lib/contact.ts` — Construye los links de WhatsApp/tel/mailto desde variables de entorno — nunca hardcodear el número de teléfono en un componente

## Reglas No Negociables

1. Sitio 100% estático — nunca agregar backend, API routes ni base de datos.
2. Cero catálogo/carrito — el negocio pidió explícitamente NO tener catálogo mientras arreglan el suyo. La sección "Nuestros productos" solo muestra categorías con un CTA a WhatsApp, nunca precios ni SKUs.
3. Cero formularios de contacto — todo CTA usa `wa.me`, `tel:` o `mailto:`.
4. Mobile-first: diseñar y probar en 375px de ancho antes que en desktop.
5. Nunca commitear `.env` — usar `.env.example` con placeholders.
6. No inventar datos que el negocio no ha confirmado (precios, horario, mínimos de compra) — cuando falte un dato real, dirigir al usuario a WhatsApp en vez de inventarlo.

## Environment Variables

| Variable | Description |
|----------|-------------|
| `PUBLIC_SITE_URL` | URL base para canonical/OG/sitemap |
| `PUBLIC_WHATSAPP_NUMBER` | Número de WhatsApp en formato internacional, sin `+` ni espacios (ej. `525580187427`) |
| `PUBLIC_PHONE_NUMBER` | Número de teléfono principal para `tel:`, mismo formato sin `52` |
| `PUBLIC_EMAIL` | Correo de ventas para `mailto:` |

**Confirmado con el cliente:** número de WhatsApp `5580187427`. Los 4 teléfonos de oficina y el correo (`ventas@aislinn.com.mx`) y dirección vienen del sitio actual (aislinn.com.mx), verificar que sigan vigentes antes de publicar.

## Documentation

Full documentation: https://docs.astro.build
