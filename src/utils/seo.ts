import {
  FAQS,
  formatCOP,
  getProductBySlug,
  SUPER_COMBOS,
  type Product,
} from '../data/catalog';

export const SITE_URL = 'https://la-galleteria.21jphl.workers.dev';
const DEFAULT_OG_IMAGE = `${SITE_URL}/images/og-cover.jpg`;
const ROUTE_JSONLD_ID = 'route-jsonld';

interface RouteSeoMeta {
  title: string;
  description: string;
  canonicalPath: string;
  image: string;
  ogType: 'website' | 'product';
  jsonLd: Record<string, unknown> | null;
}

function buildProductJsonLd(product: Product, canonicalUrl: string): Record<string, unknown> {
  const categoryName =
    product.category === 'cookie'
      ? 'New York Cookies'
      : product.category === 'cuchareable'
      ? 'Cuchareables 5 oz'
      : 'Galletorta';

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Product',
        name:
          product.category === 'cookie'
            ? `Galleta ${product.name} — New York Cookie`
            : product.name,
        description: product.description,
        image: `${SITE_URL}${product.image}`,
        sku: product.id,
        category: categoryName,
        brand: {
          '@type': 'Brand',
          name: 'La Galletería',
        },
        offers: {
          '@type': 'Offer',
          url: canonicalUrl,
          priceCurrency: 'COP',
          price: product.price,
          availability: 'https://schema.org/InStock',
          itemCondition: 'https://schema.org/NewCondition',
          areaServed: {
            '@type': 'City',
            name: 'Bogotá',
          },
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Inicio',
            item: `${SITE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: categoryName,
            item: `${SITE_URL}/#menu`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: product.name,
            item: canonicalUrl,
          },
        ],
      },
    ],
  };
}

function buildCombosJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: 'Super Combos de New York Cookies — La Galletería Bogotá',
    url: `${SITE_URL}/combos`,
    itemListElement: SUPER_COMBOS.map((combo, index) => ({
      '@type': 'Offer',
      position: index + 1,
      name: combo.name,
      description: combo.note,
      priceCurrency: 'COP',
      price: combo.price,
      availability: 'https://schema.org/InStock',
      url: `${SITE_URL}/combos`,
    })),
  };
}

function buildFaqJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

function resolveRouteSeo(pathname: string): RouteSeoMeta {
  if (pathname === '/combos') {
    return {
      title: 'Super Combos de 4, 6 y 8 Galletas · La Galletería Bogotá',
      description:
        'Arma tu caja de Super Combos de 4 ($32.000), 6 ($48.000) u 8 ($64.000) New York Cookies rellenas a domicilio en Bogotá. Combina tus sabores favoritos.',
      canonicalPath: '/combos',
      image: DEFAULT_OG_IMAGE,
      ogType: 'website',
      jsonLd: buildCombosJsonLd(),
    };
  }

  if (pathname === '/cotizar') {
    return {
      title: 'Cotizar Eventos, Empresas y Mayoristas · La Galletería Bogotá',
      description:
        'Cotiza pedidos grandes de New York Cookies, Galletortas y Cuchareables para cumpleaños, oficinas, bodas y regalos corporativos a domicilio en Bogotá.',
      canonicalPath: '/cotizar',
      image: DEFAULT_OG_IMAGE,
      ogType: 'website',
      jsonLd: null,
    };
  }

  if (pathname === '/domicilios') {
    return {
      title: 'Domicilios en Bogotá y Preguntas Frecuentes · La Galletería',
      description:
        'Información sobre pedidos a domicilio en Bogotá (mínimo 3 galletas), tiempos de horneo, cómo recalentar tus New York Cookies y canal oficial de WhatsApp.',
      canonicalPath: '/domicilios',
      image: DEFAULT_OG_IMAGE,
      ogType: 'website',
      jsonLd: buildFaqJsonLd(),
    };
  }

  if (pathname === '/terminos') {
    return {
      title: 'Términos y Condiciones · La Galletería Bogotá',
      description:
        'Condiciones de servicio a domicilio en Bogotá, garantía de alimentos perecederos, alérgenos y canales de PQRS de La Galletería.',
      canonicalPath: '/terminos',
      image: DEFAULT_OG_IMAGE,
      ogType: 'website',
      jsonLd: null,
    };
  }

  if (pathname === '/privacidad') {
    return {
      title: 'Política de Tratamiento de Datos · La Galletería Bogotá',
      description:
        'Política de privacidad y tratamiento de datos personales de La Galletería Bogotá conforme a la Ley 1581 de 2012 y el Decreto 1377 de 2013.',
      canonicalPath: '/privacidad',
      image: DEFAULT_OG_IMAGE,
      ogType: 'website',
      jsonLd: null,
    };
  }

  if (pathname.startsWith('/producto/')) {
    const slug = pathname.replace('/producto/', '').replace(/\/$/, '');
    const product = getProductBySlug(slug);
    if (product) {
      const canonicalPath = `/producto/${product.slug}`;
      const canonicalUrl = `${SITE_URL}${canonicalPath}`;
      const productTitle =
        product.category === 'cookie'
          ? `Galleta de ${product.name} (${formatCOP(product.price)}) · New York Cookie Bogotá | La Galletería`
          : `${product.name} (${formatCOP(product.price)}) a domicilio en Bogotá | La Galletería`;
      const productDesc = `${product.shortDescription} Precio: ${formatCOP(
        product.price
      )}. Pide a domicilio en Bogotá por WhatsApp con La Galletería.`;

      return {
        title: productTitle,
        description: productDesc,
        canonicalPath,
        image: `${SITE_URL}${product.image}`,
        ogType: 'product',
        jsonLd: buildProductJsonLd(product, canonicalUrl),
      };
    }
  }

  return {
    title: 'La Galletería Bogotá — New York Cookies rellenas a domicilio',
    description:
      'La Galletería Bogotá (@lagalleteriabta): New York Cookies rellenas, Super Combos de 4, 6 y 8 galletas, Galletorta y Cuchareables artesanales a domicilio en Bogotá.',
    canonicalPath: '/',
    image: DEFAULT_OG_IMAGE,
    ogType: 'website',
    jsonLd: null,
  };
}

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function syncRouteJsonLd(jsonLd: Record<string, unknown> | null): void {
  const existing = document.getElementById(ROUTE_JSONLD_ID);
  if (!jsonLd) {
    existing?.remove();
    return;
  }

  let script = existing as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = ROUTE_JSONLD_ID;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(jsonLd);
}

export function applyRouteSeo(pathname: string): void {
  const meta = resolveRouteSeo(pathname);
  const canonicalUrl = `${SITE_URL}${meta.canonicalPath}`;

  document.title = meta.title;
  upsertCanonical(canonicalUrl);
  upsertMetaTag('name', 'description', meta.description);

  upsertMetaTag('property', 'og:type', meta.ogType);
  upsertMetaTag('property', 'og:title', meta.title);
  upsertMetaTag('property', 'og:description', meta.description);
  upsertMetaTag('property', 'og:url', canonicalUrl);
  upsertMetaTag('property', 'og:image', meta.image);

  upsertMetaTag('name', 'twitter:title', meta.title);
  upsertMetaTag('name', 'twitter:description', meta.description);
  upsertMetaTag('name', 'twitter:image', meta.image);

  syncRouteJsonLd(meta.jsonLd);
}
