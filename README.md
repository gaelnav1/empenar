# Empeñar.com — Foundation

Base técnica orientada a SEO + captación de leads.

## Principios
1. SEO es adquisición, no contenido aislado.
2. Una valuación existe antes que un lead; un lead referencia una valuación.
3. IA identifica; el motor de precio valúa.
4. Cada visita y conversión se puede atribuir a landing/keyword/campaña.
5. Las páginas programáticas no se indexan hasta tener contenido/datos suficientes.
6. Leads y valuaciones no aceptan escritura anónima directa desde Supabase Data API.

## Primer hito funcional
- Home indexable
- `/empenar/[slug]`
- `/cuanto-me-dan-por/[slug]`
- creación de valuación
- creación de lead
- eventos del funnel
- sitemap + robots

## Antes de producción
- Crear proyecto Supabase dedicado
- Aplicar `supabase/migrations/001_foundation.sql`
- Crear cliente server-only con secret key para escrituras
- Añadir rate limiting / CAPTCHA en endpoints públicos
- Añadir política de privacidad y consentimiento
- Conectar GA4/Search Console o PostHog
- Crear catálogo inicial de categorías/productos
- Añadir panel admin con auth
- Añadir Storage privado para fotos de valuación
