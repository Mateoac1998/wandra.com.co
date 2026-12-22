import { media } from '@/lib/media';
import type { Article } from '@/lib/blog';

export const guia: Article = {
  slug: 'guia-definitiva-kombucha',
  title: 'Kombucha: guía para conocerla y disfrutarla',
  description: 'Una introducción clara a la bebida fermentada, su proceso y formas de servirla.',
  published: '2025-02-12', category: 'Kombucha', cluster: 'kombucha',
  heroImage: { src: media.pack500, alt: 'Caja de kombucha Wandra de 500 ml' },
  productSlug: 'six-pack-kombucha-500-ml',
  keyPoints: ["Se prepara con té endulzado y un cultivo vivo, y se deja fermentar.", "Se sirve bien fría, sola o acompañando una comida.", "Mantenla refrigerada y revisa la etiqueta de cada producto."],
  body: [
    { heading: '¿Qué es la kombucha?', text: 'La kombucha es una bebida fermentada que parte de té endulzado y un cultivo vivo conocido como SCOBY. El resultado es una bebida de sabor ácido, ligeramente dulce y con burbujas naturales.' },
    { heading: '¿Cómo se elabora?', text: 'El té preparado se deja fermentar con el cultivo. Después, se puede combinar con ingredientes que aportan distintos perfiles de sabor. En Wandra el tiempo y la refrigeración forman parte del cuidado del producto.' },
    { heading: 'Cómo disfrutarla', text: 'Sírvela bien fría. Puedes tomarla sola, acompañar una comida o usarla como base de una bebida sin alcohol. Si es la primera vez que la pruebas, empieza con una porción pequeña y observa cómo te sienta.' },
    { heading: 'Conservación', text: 'Mantén la kombucha refrigerada y consulta la etiqueta de cada producto para conocer sus ingredientes, fecha y recomendaciones de consumo.' },
  ],
};
