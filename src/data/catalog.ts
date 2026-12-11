export type ProductCategory = 'cookie' | 'cuchareable' | 'galletorta';

export interface ProductDetails {
  base: string;
  filling: string;
  texture: string;
  servingTip: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  subtitle: string;
  shortDescription: string;
  description: string;
  details: ProductDetails;
  image: string;
  tag?: string;
  colombian?: boolean;
  excludedFromCombo?: boolean;
  relatedSlugs: string[];
}

export interface SuperCombo {
  id: string;
  count: 4 | 6 | 8;
  name: string;
  price: number;
  note: string;
}

export interface EventTier {
  id: string;
  name: string;
  quantityLabel: string;
  defaultCount: number;
  idealFor: string;
  highlights: string[];
}

export const WHATSAPP_NUMBER = '573213434876';
export const DISPLAY_PHONE = '321 343 4876';
export const SOCIAL_HANDLE = '@lagalleteriabta';
export const TIKTOK_URL = 'https://www.tiktok.com/@lagalleteriabta';
export const INSTAGRAM_URL = 'https://www.instagram.com/lagalleteriabta';
export const LINKTREE_URL = 'https://linktr.ee/Lagalleteriabta';

export const NEW_YORK_COOKIES: Product[] = [
  {
    id: 'nutella',
    slug: 'nutella',
    name: 'Nutella',
    category: 'cookie',
    price: 8000,
    subtitle: 'New York Cookie',
    shortDescription: 'Chips de chocolate y corazón generoso de Nutella derretida.',
    description:
      'Galleta artesanal estilo New York con chips de chocolate y un generoso relleno de Nutella. Su exterior dorado y ligeramente crujiente contrasta con un centro cremoso, logrando una combinación equilibrada de texturas y sabor.',
    details: {
      base: 'Masa dorada estilo New York con chips de chocolate',
      filling: 'Corazón abundante de crema de avellanas Nutella',
      texture: 'Exterior ligeramente crujiente, centro melcochoso',
      servingTip: 'Caliéntala 10 a 15 segundos en microondas para revivir el relleno derretido.',
    },
    image: '/images/cookie-nutella.jpg',
    tag: 'Más pedida',
    relatedSlugs: ['chocomasmello', 'pistacho', 'red-velvet'],
  },
  {
    id: 'pistacho',
    slug: 'pistacho',
    name: 'Pistacho',
    category: 'cookie',
    price: 9000,
    subtitle: 'New York Cookie',
    shortDescription: 'Masa de pistacho con ralladura de chocolate blanco y relleno cremoso.',
    description:
      'Galleta artesanal de pistacho estilo New York. Con ralladura de chocolate blanco y un cremoso relleno de pistacho en su interior. Una combinación delicada y equilibrada, donde el sabor intenso del pistacho se mezcla con la dulzura del chocolate blanco en cada bocado.',
    details: {
      base: 'Masa artesanal de pistacho con ralladura de chocolate blanco',
      filling: 'Centro cremoso de pistacho',
      texture: 'Gruesa, suave por dentro y dorada en los bordes',
      servingTip: 'Disfrútala tibia (10 segundos en microondas) para resaltar el aroma del pistacho.',
    },
    image: '/images/cookie-pistacho.jpg',
    tag: 'Edición especial',
    excludedFromCombo: true,
    relatedSlugs: ['red-velvet', 'nutella', 'arequipe-queso'],
  },
  {
    id: 'red-velvet',
    slug: 'red-velvet',
    name: 'Red Velvet',
    category: 'cookie',
    price: 8000,
    subtitle: 'New York Cookie',
    shortDescription: 'Cacao suave Red Velvet con queso crema y trozos de chocolate blanco.',
    description:
      'Nuestra clásica New York Cookie en su irresistible versión Red Velvet: una galleta suave y de intenso sabor a chocolate, con un corazón cremoso de queso crema y trozos de chocolate blanco que aportan el equilibrio perfecto entre intensidad, dulzura y cremosidad.',
    details: {
      base: 'Masa Red Velvet con cacao y trozos de chocolate blanco',
      filling: 'Corazón cremoso de queso crema',
      texture: 'Aterciopelada por dentro con bordes firmes',
      servingTip: 'Ideal a temperatura ambiente o tibia por 10 segundos.',
    },
    image: '/images/cookie-redvelvet.jpg',
    tag: 'Favorita TikTok',
    relatedSlugs: ['oreo', 'nutella', 'pistacho'],
  },
  {
    id: 'chocomasmello',
    slug: 'chocomasmello',
    name: 'Chocomasmello',
    category: 'cookie',
    price: 8000,
    subtitle: 'New York Cookie',
    shortDescription: 'Rellena de masmelo fundido y Nutella intensa.',
    description:
      'Galleta artesanal estilo New York rellena de masmelo y Nutella. Su centro suave y cremoso combina la textura ligera del masmelo con la intensidad de la Nutella, creando una mezcla equilibrada de sabor y textura.',
    details: {
      base: 'Masa estilo New York con chips de chocolate',
      filling: 'Masmelo suave y crema de avellanas Nutella',
      texture: 'Estirable y fundente al partirla tibia',
      servingTip: 'Caliéntala 12 segundos en microondas para disfrutar el hilo de masmelo derretido.',
    },
    image: '/images/cookie-chocomasmello.jpg',
    relatedSlugs: ['nutella', 'nuteramo', 'galletorta'],
  },
  {
    id: 'nuteramo',
    slug: 'nuteramo',
    name: 'Nuteramo',
    category: 'cookie',
    price: 8000,
    subtitle: 'New York Cookie',
    shortDescription: 'Rellena de ponqué Ramo con sabor casero irresistible.',
    description:
      'Galleta artesanal estilo New York rellena de ponqué Ramo. Su interior suave y cremoso combina el sabor casero del ponqué Ramo con una textura agradable que la convierte en una opción diferente y deliciosa.',
    details: {
      base: 'Masa artesanal New York con chispas de chocolate',
      filling: 'Interior suave y cremoso de ponqué Ramo',
      texture: 'Miga suave y centro húmedo chocolatoso',
      servingTip: 'Acompáñala con un vaso de leche fría o café recién hecho.',
    },
    image: '/images/cookie-nuteramo.jpg',
    tag: 'Sabor local',
    colombian: true,
    relatedSlugs: ['queso-bocadillo', 'arequipe-queso', 'nutella'],
  },
  {
    id: 'oreo',
    slug: 'oreo',
    name: 'Oreo',
    category: 'cookie',
    price: 8000,
    subtitle: 'New York Cookie',
    shortDescription: 'Trozos crocantes de Oreo con relleno cremoso de queso crema.',
    description:
      'Galleta artesanal estilo New York con trozos de galleta Oreo y relleno de queso crema. Su interior suave y cremoso combina el sabor característico de la Oreo con pequeños trozos de galleta que aportan textura y equilibrio en cada bocado.',
    details: {
      base: 'Masa New York cargada con trozos de galleta Oreo',
      filling: 'Centro cremoso de queso crema',
      texture: 'Contraste crocante de Oreo con relleno suave',
      servingTip: 'Deliciosa a temperatura ambiente o ligeramente tibia.',
    },
    image: '/images/cookie-oreo.jpg',
    relatedSlugs: ['red-velvet', 'chocomasmello', 'nutella'],
  },
  {
    id: 'arequipe-canela',
    slug: 'arequipe-canela',
    name: 'Arequipe y Canela',
    category: 'cookie',
    price: 8000,
    subtitle: 'New York Cookie',
    shortDescription: 'Masa especiada con canela y abundante arequipe artesanal.',
    description:
      'Galleta artesanal estilo New York con canela en su masa y un generoso relleno de arequipe artesanal. Su interior suave y cremoso combina el dulzor del arequipe con el toque cálido de la canela, logrando una mezcla deliciosa en cada bocado.',
    details: {
      base: 'Masa gruesa aromatizada con canela',
      filling: 'Arequipe artesanal cremoso',
      texture: 'Suave y perfumada, con centro fundente',
      servingTip: 'Un toque de calor (10 segundos) despierta todo el aroma de la canela.',
    },
    image: '/images/cookie-arequipe-canela.jpg',
    colombian: true,
    relatedSlugs: ['arequipe-queso', 'matrimonio', 'galletorta'],
  },
  {
    id: 'arequipe-queso',
    slug: 'arequipe-queso',
    name: 'Arequipe Queso',
    category: 'cookie',
    price: 8000,
    subtitle: 'New York Cookie',
    shortDescription: 'Contraste perfecto entre arequipe dulce y centro cremoso de queso.',
    description:
      'Galleta artesanal estilo New York con un delicioso relleno de queso y arequipe. Una mezcla de masa gruesa y suave con un delicioso centro cremoso de queso y arequipe, creando un contraste irresistible entre lo dulce y lo suave.',
    details: {
      base: 'Masa gruesa y dorada estilo New York',
      filling: 'Doble relleno de queso cremoso y arequipe',
      texture: 'Suave, equilibrada entre dulce y lácteo',
      servingTip: 'Caliéntala 12 segundos para lograr el contraste tibio del queso y arequipe.',
    },
    image: '/images/cookie-arequipe-queso.jpg',
    tag: 'Clásico bogotano',
    colombian: true,
    relatedSlugs: ['queso-bocadillo', 'arequipe-canela', 'matrimonio'],
  },
  {
    id: 'tentacion-mani',
    slug: 'tentacion-mani',
    name: 'Tentación Maní',
    category: 'cookie',
    price: 8000,
    subtitle: 'New York Cookie',
    shortDescription: 'Mantequilla de maní cremosa con trozos de maní tostado.',
    description:
      'Galleta artesanal estilo New York rellena de mantequilla de maní y trozos de maní tostado. Su interior suave y cremoso se complementa con el toque crujiente del maní, creando una combinación equilibrada de textura y sabor.',
    details: {
      base: 'Masa artesanal con trozos de maní tostado',
      filling: 'Centro cremoso de mantequilla de maní',
      texture: 'Tostada y crocante por fuera, mantequillosa por dentro',
      servingTip: 'Ideal tibia para que la mantequilla de maní fluya al partirla.',
    },
    image: '/images/cookie-mani.jpg',
    relatedSlugs: ['nutella', 'arequipe-canela', 'oreo'],
  },
  {
    id: 'queso-bocadillo',
    slug: 'queso-bocadillo',
    name: 'Queso con Bocadillo',
    category: 'cookie',
    price: 8000,
    subtitle: 'New York Cookie',
    shortDescription: 'Inspirada en el clásico colombiano: bocadillo y queso crema.',
    description:
      'Galleta artesanal estilo New York con trozos de bocadillo y relleno de queso crema. Una combinación inspirada en el tradicional queso con bocadillo, con un interior suave y cremoso que aporta equilibrio en cada bocado.',
    details: {
      base: 'Masa New York con trozos de bocadillo de guayaba',
      filling: 'Centro suave de queso crema',
      texture: 'Tierna, frutal y cremosa',
      servingTip: 'Perfecta para acompañar un tinto o café con leche bogotano.',
    },
    image: '/images/cookie-bocadillo.jpg',
    tag: 'Tradición local',
    colombian: true,
    relatedSlugs: ['arequipe-queso', 'matrimonio', 'nuteramo'],
  },
  {
    id: 'matrimonio',
    slug: 'matrimonio',
    name: 'Matrimonio',
    category: 'cookie',
    price: 8000,
    subtitle: 'New York Cookie',
    shortDescription: 'Triple relleno de queso crema, arequipe y mora artesanal.',
    description:
      'Galleta artesanal estilo New York rellena de queso crema, arequipe y mora. Su interior suave y cremoso combina el dulzor del arequipe con el toque frutal de mora, creando una mezcla equilibrada de sabor y textura.',
    details: {
      base: 'Masa gruesa estilo New York',
      filling: 'Queso crema, arequipe y reducción frutal de mora',
      texture: 'Jugosa, dulce y con notas ácidas balanceadas',
      servingTip: 'Caliéntala apenas 8 a 10 segundos para conservar la frescura de la mora.',
    },
    image: '/images/cookie-matrimonio.jpg',
    colombian: true,
    relatedSlugs: ['mora', 'arequipe-queso', 'queso-bocadillo'],
  },
  {
    id: 'mora',
    slug: 'mora',
    name: 'Mora',
    category: 'cookie',
    price: 8000,
    subtitle: 'New York Cookie',
    shortDescription: 'Relleno cremoso de mora con balance entre dulce y ácido.',
    description:
      'Nuestra New York Cookie de mora combina una masa suave y gruesa por dentro, ligeramente crocante por fuera, con un irresistible relleno cremoso de mora que aporta el equilibrio perfecto entre dulce y ácido.',
    details: {
      base: 'Masa artesanal New York de borde dorado',
      filling: 'Relleno cremoso de mora artesanal',
      texture: 'Crocante por fuera y frutal por dentro',
      servingTip: 'Riquísima a temperatura ambiente o tibia por 10 segundos.',
    },
    image: '/images/cookie-mora.jpg',
    relatedSlugs: ['matrimonio', 'cuchareable-frutos-rojos', 'queso-bocadillo'],
  },
];

export const CUCHAREABLES: Product[] = [
  {
    id: 'cuchareable-frutos-rojos',
    slug: 'cuchareable-frutos-rojos',
    name: 'Cuchareable Frutos Rojos',
    category: 'cuchareable',
    price: 10000,
    subtitle: 'Vaso 5 onzas',
    shortDescription: 'Queso crema, salsa de frutos rojos, galleta y queso rallado.',
    description:
      'Un delicioso cuchareable de queso crema, salsa artesanal de frutos rojos, una base crocante de galleta y de topping un delicioso queso rallado.',
    details: {
      base: 'Crumble crocante de galleta en el fondo',
      filling: 'Crema de queso crema y salsa artesanal de frutos rojos',
      texture: 'Capas frescas, cremosas y crocantes con queso rallado',
      servingTip: 'Disfrútalo bien frío directamente con cuchara (vaso sellado de 5 oz).',
    },
    image: '/images/cuchareable-frutos-rojos.png',
    tag: '5 onzas',
    relatedSlugs: ['cuchareable-klim', 'cuchareable-limon', 'mora'],
  },
  {
    id: 'cuchareable-klim',
    slug: 'cuchareable-klim',
    name: 'Cuchareable Klim',
    category: 'cuchareable',
    price: 10000,
    subtitle: 'Vaso 5 onzas',
    shortDescription: 'Crema de leche Klim, crumble de Ducales y lluvia de Klim.',
    description:
      'Un delicioso cuchareable de suave crema de Klim, con capas de crumble de galleta Ducales y un irresistible topping de una capa de Klim espolvoreada.',
    details: {
      base: 'Capas de crumble de galleta Ducales',
      filling: 'Suave crema de leche Klim',
      texture: 'Cremosa con toque dulce-salado de Ducales',
      servingTip: 'Ideal frío para comer a cucharadas hasta el fondo.',
    },
    image: '/images/cuchareable-klim.png',
    tag: '5 onzas',
    colombian: true,
    relatedSlugs: ['cuchareable-cafe', 'nuteramo', 'cuchareable-frutos-rojos'],
  },
  {
    id: 'cuchareable-cafe',
    slug: 'cuchareable-cafe-vainilla',
    name: 'Cuchareable Café Vainilla',
    category: 'cuchareable',
    price: 10000,
    subtitle: 'Vaso 5 onzas',
    shortDescription: 'Cremoso de café, chocolate derretido y salsa de vainilla.',
    description:
      'Un delicioso cuchareable de cremoso de café con una base de crumble, una capa de chocolate derretido y de topping una salsa de vainilla con chocolate rallado encima.',
    details: {
      base: 'Crumble artesanal de galleta',
      filling: 'Cremoso de café, capa de chocolate derretido y salsa de vainilla',
      texture: 'Intenso y sedoso con virutas de chocolate',
      servingTip: 'Servir frío; combina de maravilla con una galleta tibia.',
    },
    image: '/images/cuchareable-cafe.png',
    tag: '5 onzas',
    colombian: true,
    relatedSlugs: ['cuchareable-klim', 'nutella', 'cuchareable-mango'],
  },
  {
    id: 'cuchareable-limon',
    slug: 'cuchareable-limon',
    name: 'Cuchareable Limón',
    category: 'cuchareable',
    price: 10000,
    subtitle: 'Vaso 5 onzas',
    shortDescription: 'Suave crema cítrica de limón, galleta y coco espolvoreado.',
    description:
      'Un delicioso cuchareable de suave crema de limón con capas de crumble de galleta y de topping coco espolvoreado.',
    details: {
      base: 'Capas de crumble de galleta crocante',
      filling: 'Crema cítrica y sedosa de limón',
      texture: 'Ligera, refrescante y con topping de coco',
      servingTip: 'Mantener refrigerado hasta el momento de disfrutar.',
    },
    image: '/images/cuchareable-limon.png',
    tag: '5 onzas',
    relatedSlugs: ['cuchareable-mango', 'cuchareable-durazno', 'cuchareable-frutos-rojos'],
  },
  {
    id: 'cuchareable-mango',
    slug: 'cuchareable-mango',
    name: 'Cuchareable de Mango',
    category: 'cuchareable',
    price: 10000,
    subtitle: 'Vaso 5 onzas',
    shortDescription: 'Crema y compota de mango con almendras y chocolate rallado.',
    description:
      'Un delicioso cuchareable de cremosa mezcla de mango, con una capa de compota de mango y un topping de almendras trituradas con chocolate rallado.',
    details: {
      base: 'Base crocante de crumble de galleta',
      filling: 'Mezcla cremosa de mango y compota natural de mango',
      texture: 'Tropical y cremosa con almendras trituradas y chocolate',
      servingTip: 'Mejor bien frío para sentir el contraste con las almendras.',
    },
    image: '/images/cuchareable-mango.png',
    tag: '5 onzas',
    relatedSlugs: ['cuchareable-durazno', 'cuchareable-limon', 'cuchareable-frutos-rojos'],
  },
  {
    id: 'cuchareable-durazno',
    slug: 'cuchareable-durazno',
    name: 'Cuchareable de Durazno',
    category: 'cuchareable',
    price: 10000,
    subtitle: 'Vaso 5 onzas',
    shortDescription: 'Crema de durazno, compota con trozos y chocolate blanco.',
    description:
      'Un delicioso cuchareable de cremosa mezcla de durazno, con una capa de compota y trozos de durazno, y un topping de chocolate blanco rallado.',
    details: {
      base: 'Base crocante de galleta',
      filling: 'Crema de durazno y compota con trozos jugosos',
      texture: 'Suave y frutal con virutas de chocolate blanco',
      servingTip: 'Servir frío directamente en su vaso domo de 5 oz.',
    },
    image: '/images/cuchareable-durazno.png',
    tag: '5 onzas',
    relatedSlugs: ['cuchareable-mango', 'cuchareable-frutos-rojos', 'cuchareable-limon'],
  },
];

export const GALLETORTA_PRODUCT: Product = {
  id: 'galletorta',
  slug: 'galletorta',
  name: 'Galletorta',
  category: 'galletorta',
  price: 35000,
  subtitle: 'Para compartir · 3 a 6 porciones',
  shortDescription: 'Galleta + torta en molde con abundante relleno. Elige entre 6 sabores.',
  description:
    'La combinación perfecta entre una galleta y una torta, con una textura irresistible, suave por dentro y ligeramente crocante por fuera. Perfecta para compartir: rinde de 3 a 4 porciones normales o de 5 a 6 porciones pequeñas. Te sorprenderá su delicioso sabor y abundante relleno.',
  details: {
    base: 'Masa gruesa de galleta horneada en molde rectangular',
    filling: 'Elige entre 6 rellenos clásicos (opcional relleno extra +$4.000)',
    texture: 'Bordes dorados crocantes y centro tibio tipo torta-galleta',
    servingTip: 'Sírvela tibia con helado de vainilla o directo del molde para compartir.',
  },
  image: '/images/galletorta.jpg',
  tag: 'Para compartir',
  relatedSlugs: ['nutella', 'chocomasmello', 'red-velvet'],
};

export const ALL_CATALOG_PRODUCTS: Product[] = [
  ...NEW_YORK_COOKIES,
  GALLETORTA_PRODUCT,
  ...CUCHAREABLES,
];

export function getProductBySlug(slug: string): Product | undefined {
  return ALL_CATALOG_PRODUCTS.find((p) => p.slug === slug);
}

export const SUPER_COMBOS: SuperCombo[] = [
  {
    id: 'combo-4',
    count: 4,
    name: 'Combo 4 Galletas',
    price: 32000,
    note: 'Armas tu caja con 4 sabores de $8.000 (excepto Pistacho).',
  },
  {
    id: 'combo-6',
    count: 6,
    name: 'Combo 6 Galletas',
    price: 48000,
    note: 'Ideal para compartir en casa o repetir tus favoritas (excepto Pistacho).',
  },
  {
    id: 'combo-8',
    count: 8,
    name: 'Combo 8 Galletas',
    price: 64000,
    note: 'Caja grande para reunión, oficina o regalo (excepto Pistacho).',
  },
];

export const GALLETORTA_FLAVORS: string[] = [
  'Nutella con chips',
  'Chocomasmelo (Nutella con masmelo)',
  'Arequipe canela',
  'Oreo',
  'Mantequilla de maní',
  'Red velvet',
];

export const GALLETORTA_BASE_PRICE = 35000;
export const GALLETORTA_EXTRA_FILLING_PRICE = 4000;

export const UNKNOWN_LOCALIDAD = 'No sé mi localidad';

export const BOGOTA_LOCALIDADES: string[] = [
  'Chapinero',
  'Usaquén',
  'Suba',
  'Teusaquillo',
  'Barrios Unidos',
  'Engativá',
  'Fontibón',
  'Kennedy',
  'Puente Aranda',
  'Santa Fe / La Candelaria',
  'Antonio Nariño',
  'Rafael Uribe Uribe',
  'San Cristóbal',
  'Tunjuelito',
  'Bosa',
  'Ciudad Bolívar',
  'Usme',
  'Alrededores (Soacha / Chía / Cota / La Calera)',
];

const BARRIO_TO_LOCALIDAD: Array<[RegExp, string]> = [
  [/\b(chico|chicó|rosales|quinta camacho|pardo rubio|virrey|chapinero|marly|sucre|antiguo country)\b/i, 'Chapinero'],
  [/\b(cedritos|santa barbara|santa bárbara|usaquen|usaquén|contador|la calleja|bella suiza|country|bella vista|verbenal|tobarin)\b/i, 'Usaquén'],
  [/\b(colina|colina campestre|niza|suba|mazuren|mazurén|pasadena|ciudad jardin|tibabuyes|lombardia|lombardía|prado veraniego|alhambra)\b/i, 'Suba'],
  [/\b(galerias|galerías|palermo|campin|campín|soledad|park way|salitre greco|esmeralda|nicolas de federman|nicolás de federmán|teusaquillo|pablo vi)\b/i, 'Teusaquillo'],
  [/\b(7 de agosto|siete de agosto|doce de octubre|alcazares|alcázares|jorge eliecer|modelo norte|san felipe|metropolis|metrópolis)\b/i, 'Barrios Unidos'],
  [/\b(normandia|normandía|engativa|engativá|ferias|bochica|alcala|minutos de dios|minuto de dios|alvarez|garces navas|quirigua|santa helenita)\b/i, 'Engativá'],
  [/\b(modelia|hayuelos|fontibon|fontibón|ciudad salitre|salitre|capellania|capellanía|el tintal|villa alsacia)\b/i, 'Fontibón'],
  [/\b(kennedy|castilla|bavaria|tintal|timiza|carvajal|marsella|plaza de las americas|plaza de las américas|techo|mandalay|provenza)\b/i, 'Kennedy'],
  [/\b(puente aranda|ciudad montes|santa matilde|galán|salazar gomez|veraguas|muzú)\b/i, 'Puente Aranda'],
  [/\b(candelaria|macarena|santa fe|las nieves|las aguas|centro internacional|perseverancia)\b/i, 'Santa Fe / La Candelaria'],
  [/\b(restrepo|antonio narino|antonio nariño|policarpa|ciudad jorge|ciudad bernal|santander)\b/i, 'Antonio Nariño'],
  [/\b(bosa|porvenir|recreo|piamonte|la libertad)\b/i, 'Bosa'],
  [/\b(chia|chía|cajica|cajicá|soacha|cota|la calera|mosquera|funza|madrid)\b/i, 'Alrededores (Soacha / Chía / Cota / La Calera)'],
];

export function suggestLocalidadFromBarrio(barrio: string): string | null {
  const clean = barrio.trim();
  if (clean.length < 3) return null;
  for (const [pattern, localidad] of BARRIO_TO_LOCALIDAD) {
    if (pattern.test(clean)) return localidad;
  }
  return null;
}

export const EVENT_TYPES: string[] = [
  'Cumpleaños o celebración familiar',
  'Oficina / Evento empresarial',
  'Regalos corporativos',
  'Matrimonio, grado o baby shower',
  'Pedido al por mayor / emprendimiento',
  'Otro evento',
];

export const EVENT_TIERS: EventTier[] = [
  {
    id: 'oficina',
    name: 'Caja Reunión u Oficina',
    quantityLabel: '12 a 24 galletas',
    defaultCount: 16,
    idealFor: 'Equipos de trabajo, tardes de café y cumpleaños pequeños.',
    highlights: [
      'Surtido con tus sabores favoritos o los más pedidos',
      'Opción de incluir galletas de Pistacho y Galletorta',
      'Entrega programada a domicilio en Bogotá',
    ],
  },
  {
    id: 'celebracion',
    name: 'Mesa Dulce & Celebraciones',
    quantityLabel: '25 a 50 galletas',
    defaultCount: 36,
    idealFor: 'Cumpleaños, grados, baby showers y reuniones familiares.',
    highlights: [
      'Combina New York Cookies, Galletortas y Cuchareables',
      'Horneo coordinado para que lleguen frescas al evento',
      'Atención directa por WhatsApp para definir detalles',
    ],
  },
  {
    id: 'corporativo',
    name: 'Eventos Corporativos & Bodas',
    quantityLabel: '50 a 200+ galletas',
    defaultCount: 80,
    idealFor: 'Lanzamientos de marca, detalles para clientes y bodas.',
    highlights: [
      'Producción bajo reserva con anticipación',
      'Selección curada de sabores clásicos y colombianos',
      'Cotización personalizada directa con nuestro equipo',
    ],
  },
];

export const FAQS = [
  {
    question: '¿Cuál es el pedido mínimo para domicilio?',
    answer:
      'Hacemos envíos a domicilio en Bogotá con pedidos desde mínimo 3 galletas individuales, o puedes elegir cualquiera de nuestros Super Combos (4, 6 u 8 galletas), Galletorta o Cuchareables.',
  },
  {
    question: '¿Cuánto cuesta el domicilio en Bogotá?',
    answer:
      'El valor del domicilio depende de tu localidad y barrio en Bogotá. Al enviar tu pedido con tu dirección por WhatsApp (321 343 4876), te confirmamos el valor exacto al instante.',
  },
  {
    question: '¿Tienen punto físico o solo domicilios?',
    answer:
      'Actualmente trabajamos únicamente con pedidos a domicilio en Bogotá para garantizar que tus galletas salgan frescas y recién horneadas directo hasta tu puerta.',
  },
  {
    question: '¿Por qué la galleta de Pistacho no entra en los Super Combos?',
    answer:
      'Pistacho es nuestra edición especial artesanal ($9.000 c/u) elaborada con relleno cremoso de pistacho y chocolate blanco. Puedes sumarla individualmente junto a cualquier Super Combo.',
  },
  {
    question: '¿Cómo recalentar las galletas para que el relleno quede derretido?',
    answer:
      'Si no las disfrutas recién llegadas, caliéntalas de 10 a 15 segundos en microondas o 3 minutos en freidora de aire a 160 °C para revivir el centro cremoso.',
  },
];

export function formatCOP(value: number): string {
  return '$' + value.toLocaleString('es-CO');
}
