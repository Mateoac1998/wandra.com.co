# Changelog

Todas las versiones relevantes de Wandra se registran aquí.

## Sin publicar

### Añadido

- Metaetiqueta `facebook-domain-verification` (verificación de dominio de Meta) renderizada en el `<head>` del HTML del servidor.
- Banner de consentimiento de cookies (necesarias, analítica y marketing) con preferencia persistente y opción de cambiarla desde `/politicas#cookies`.
- Meta Pixel (`NEXT_PUBLIC_META_PIXEL_ID`) y GA4 (`NEXT_PUBLIC_GA4_ID`) que solo se cargan con ID válido y consentimiento, con eventos de página, producto, bolsa, checkout y compra en COP. Ver `docs/tracking.md`.
- Redirecciones permanentes desde las rutas heredadas de WordPress/WooCommerce (productos, categorías, tienda, políticas y entradas de blog).

### Cambiado

- El dominio canónico pasa a `https://wandra.com.co` (sin `www`): `NEXT_PUBLIC_SITE_URL` con respaldo en ese valor define sitemap, canonical, Open Graph y robots. Las URLs de retorno y de notificación de Mercado Pago usan ese mismo dominio (siguen en un solo origen para que el carrito y el consentimiento, guardados por origen, estén disponibles al volver). El JSON-LD no se modifica.

### Corregido

- `/tienda` redirige de forma permanente (308) a `/productos`.
- Header: se quita el enlace duplicado «La despensa»; queda un único acceso «Tienda» hacia `/productos`.
- Meta Pixel: `fbq('init', id)` se ejecuta siempre antes de cualquier evento, también si ya existía un `fbq` en la página.

## 0.3.1 — 2026-09-12

### Corregido

- El checkout ahora utiliza Checkout Pro vía Preferences API, el flujo clásico de redirección de Mercado Pago.
- Se conserva el Access Token privado en Vercel y el navegador recibe únicamente la URL segura de pago (`init_point`).

## 0.3.0 — 2026-09-12

### Añadido

- Primera etapa de ecommerce: carrito persistente, selector de presentación por producto, checkout de datos de compra/facturación y página de resultado de pago.
- Endpoint de servidor para Checkout Pro de Mercado Pago vía Orders API. El precio se vuelve a calcular con el catálogo del servidor antes de crear cada orden.
- Variables de entorno documentadas para activar Mercado Pago desde Vercel sin exponer el Access Token en el navegador o repositorio.

### Operación inicial

- El valor del envío no se cobra todavía en checkout: se confirma antes del despacho, con envío incluido desde $250.000 sujeto a cobertura.
- Pedidos B2B/Majoristas continúan por cotización directa.

## 0.2.2 — 2026-09-11

### Corregido

- Las imágenes públicas de Wandra usan de forma consistente la cuenta aprobada de Cloudinary, sin depender de una variable de entorno pública de Vercel que pueda redirigirlas a otra cuenta.
- Los recursos de imagen ahora muestran un respaldo visual si su carga falla, en lugar de dejar una sección rota.
- Los íconos de redes sociales tienen dimensiones explícitas para impedir que un estilo incompleto o en caché los expanda sobre el hero.

## 0.2.1 — 2026-09-11

### Añadido

- Catálogo B2B para restaurantes, cafés, hoteles y tiendas saludables, con sabores, formatos, precios de distribuidor, PVP sugerido y márgenes confirmados.
- Página de políticas que cubre envíos, conservación, devoluciones, términos de compra y tratamiento de datos.
- Datos de contacto comercial, ubicación en Armenia, Quindío, y accesos directos por WhatsApp para compra y mayoristas.
- Registro sanitario INVIMA de la línea de kombucha en las fichas de producto y datos estructurados de la tienda.

### Mejorado

- Sección B2B de la portada y página mayorista con condiciones comerciales verificadas: conservación, vida útil, pagos, devolución y plazo estimado.
- Navegación móvil con un panel de alto contraste, enlaces visibles y sin superposición del contenido.
- SEO técnico: `sitemap.xml` ampliado, enlaces de políticas y datos estructurados de organización actualizados.
- Botones de producto que preparan el mensaje de WhatsApp con el artículo consultado; redes sociales fijas y botón de WhatsApp refinado.

### Pendiente de información comercial

- Códigos de barras, umbral definitivo de envío gratuito para distribuidores y condiciones/capacidades del Tap System.
- Vigencia final de los precios sugeridos al consumidor y fotografías de barriles.

## 0.1.2 — 2026-09-05

### Corregido

- Anulada la carpeta de salida `dist` heredada en Vercel para permitir que Next.js use su salida de despliegue nativa.

## 0.1.1 — 2026-09-05

### Corregido

- Migrado el proceso de build de Vinext/Cloudflare a Next.js estándar para compatibilidad directa con Vercel.
- La página de inicio, catálogo, guías, FAQ y páginas de producto se generan como HTML estático durante el build.
- Añadida la configuración PostCSS requerida por Tailwind en el entorno de Next.js.

## 0.1.0 — 2026-09-05

### Añadido

- Landing editorial de Wandra con navegación, rituales, sabores, packs y newsletter.
- Catálogo de 14 productos importado del export de WooCommerce, con SKU, formatos y precios.
- Rutas individuales indexables para cada producto.
- Blog con guías de Mateo y ghee, además de preguntas frecuentes visibles.
- Metadatos SEO, canonical, Open Graph, Twitter Cards, `robots.txt`, `sitemap.xml` y datos estructurados de tienda, productos, artículos y FAQ.
- Imágenes WebP optimizadas para la portada y carpeta preparada para carga en Cloudinary.

### Mejorado

- Identidad visual Wandra: paleta, tipografías, logo blanco y fotografías editoriales.
- Fichas de sabor con tamaños, precios y llamados a la acción más claros en móvil.
- Packshots específicos para los six packs de 280 ml y 500 ml.
- Carga diferida para imágenes no prioritarias.

### Pendiente de información comercial

- Políticas definitivas de envío, devoluciones, privacidad y términos.
- Datos legales y de contacto para completar la ficha de organización y el checkout.
- URLs finales de Cloudinary, disponibilidad en inventario, ingredientes, alérgenos y tablas nutricionales por producto.
