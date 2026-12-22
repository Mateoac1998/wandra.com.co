# Guías

Cada guía es un archivo `content/guias/<slug>.ts` que exporta `guia`. El nombre del archivo es el slug (la URL: `/guias/<slug>`).

Para agregar una guía:
1. Crea el archivo con el mismo formato que las demás.
2. Regístrala en `index.ts`.
3. Define `published` (AAAA-MM-DD, hora de Colombia): la guía aparece sola ese día.

Campos de seguimiento SEO (no se muestran al público): `cluster` (`kombucha` o `ghee`) y `palabraClave` (opcional).

La plantilla de la página es una sola (`app/guias/[slug]/page.tsx`); no se crean páginas por guía.
