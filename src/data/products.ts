export type Category = 'All' | 'Puffer Jackets' | 'Outerwear' | 'Knitwear' | 'Tailoring';

export type ClothingSize = '36' | '38' | '40' | 'S' | 'M' | 'L';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface HeroJacketSlide {
  id: string;
  productId: string;
  colorName: string;
  title: string;
  subtitle: string;
  description: string;
  tagline: string;
  price: number;
  compareAtPrice: number;
  image: string;
  bgGradient: string;
  accentHex: string;
  sizes: ClothingSize[];
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: Exclude<Category, 'All'>;
  price: number;
  compareAtPrice?: number;
  image: string;
  imageFocus?: string;
  isStudioBlend?: boolean;
  studioBgHex?: string;
  description: string;
  fabric: string;
  origin: string;
  fit: string;
  note?: string;
  colors: ProductColor[];
  sizes: ClothingSize[];
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  category: Exclude<Category, 'All'>;
  price: number;
  image: string;
  imageFocus?: string;
  size: ClothingSize;
  color: ProductColor;
  quantity: number;
}

export interface TextileSpec {
  id: string;
  name: string;
  origin: string;
  weight: string;
  composition: string;
  care: string;
  description: string;
  weaveType: 'twill' | 'rib' | 'poplin';
}

export const HERO_JACKET_SLIDES: HeroJacketSlide[] = [
  {
    id: 'puffer-orange',
    productId: 'cloud-puffer-orange',
    colorName: 'Solaris Orange',
    title: 'Stand out Without trying',
    subtitle: 'Signature Edition · 750-Fill Down',
    description:
      "It's not just about staying warm. It's about stepping outside and instantly feeling confident, comfortable, and completely yourself. Designed to elevate even the simplest outfit, this jacket wraps you in lightweight warmth.",
    tagline: 'Confidence, wrapped in warmth',
    price: 149,
    compareAtPrice: 199,
    image: '/src/assets/images/puffer_jacket_orange_1796927205796.jpg',
    bgGradient:
      'radial-gradient(circle at 54% 46%, #D66012 0%, #A94509 48%, #5D2103 100%)',
    accentHex: '#D66012',
    sizes: ['36', '38', '40'],
  },
  {
    id: 'puffer-black',
    productId: 'cloud-puffer-black',
    colorName: 'Matte Obsidian',
    title: 'Stand out Without trying',
    subtitle: 'Core Collection · Water-Repellent Shell',
    description:
      "Engineered with matte Japanese micro-ripstop and ethically sourced 750-fill down. Featherlight insulation with a clean cropped architectural silhouette made for winter layering.",
    tagline: 'Confidence, wrapped in warmth',
    price: 149,
    compareAtPrice: 199,
    image: '/src/assets/images/puffer_jacket_black_1796927206482.jpg',
    bgGradient:
      'radial-gradient(circle at 54% 46%, #313438 0%, #1F2124 48%, #0E0F11 100%)',
    accentHex: '#242629',
    sizes: ['36', '38', '40'],
  },
  {
    id: 'puffer-white',
    productId: 'cloud-puffer-white',
    colorName: 'Glacier Chalk',
    title: 'Stand out Without trying',
    subtitle: 'Winter Capsule · High-Loft Baffles',
    description:
      "Soft matte chalk nylon paired with an insulated high stand collar that blocks cold wind effortlessly. Tailored proportions keep volume sculpted rather than bulky.",
    tagline: 'Confidence, wrapped in warmth',
    price: 149,
    compareAtPrice: 199,
    image: '/src/assets/images/puffer_jacket_white_1796927207058.jpg',
    bgGradient:
      'radial-gradient(circle at 54% 46%, #959DA5 0%, #737B83 48%, #3F454C 100%)',
    accentHex: '#7E868E',
    sizes: ['36', '38', '40'],
  },
  {
    id: 'puffer-crimson',
    productId: 'cloud-puffer-crimson',
    colorName: 'Crimson Satin',
    title: 'Stand out Without trying',
    subtitle: 'Atelier Release · Satin Twill Nylon',
    description:
      "Lustrous deep crimson satin nylon with tonal matte hardware and fleece-lined storm pockets. High-impact color distilled into a clean, minimal form.",
    tagline: 'Confidence, wrapped in warmth',
    price: 149,
    compareAtPrice: 199,
    image: '/src/assets/images/puffer_jacket_crimson_1796927206850.jpg',
    bgGradient:
      'radial-gradient(circle at 54% 46%, #A31B2A 0%, #76111C 48%, #3B060C 100%)',
    accentHex: '#881621',
    sizes: ['36', '38', '40'],
  },
];

export const CATEGORIES: Category[] = [
  'All',
  'Puffer Jackets',
  'Outerwear',
  'Knitwear',
  'Tailoring',
];

export const PRODUCTS: Product[] = [
  {
    id: 'cloud-puffer-orange',
    sku: 'JM-PF-01',
    name: 'Aero Down Puffer — Solaris',
    category: 'Puffer Jackets',
    price: 149,
    compareAtPrice: 199,
    image: '/src/assets/images/puffer_jacket_orange_1796927205796.jpg',
    isStudioBlend: true,
    studioBgHex: '#A94509',
    description:
      'Cropped architectural puffer jacket in high-sheen Solaris orange nylon filled with 750-fill recycled duck down.',
    fabric: '100% Recycled Ripstop Nylon · 750-Fill Down',
    origin: 'Engineered in Milan, Italy',
    fit: 'Cropped boxy silhouette with elasticated storm cuffs.',
    note: 'Hero Colorway',
    colors: [{ name: 'Solaris Orange', hex: '#D66012' }],
    sizes: ['36', '38', '40'],
  },
  {
    id: 'cloud-puffer-black',
    sku: 'JM-PF-02',
    name: 'Aero Down Puffer — Obsidian',
    category: 'Puffer Jackets',
    price: 149,
    compareAtPrice: 199,
    image: '/src/assets/images/puffer_jacket_black_1796927206482.jpg',
    isStudioBlend: true,
    studioBgHex: '#1F2124',
    description:
      'Matte obsidian puffer crafted from windproof micro-ripstop with concealed zip pockets and high funnel collar.',
    fabric: '100% Matte Micro-Ripstop · 750-Fill Down',
    origin: 'Engineered in Milan, Italy',
    fit: 'Cropped boxy silhouette. Take your normal EU size.',
    note: 'Best Seller',
    colors: [{ name: 'Matte Obsidian', hex: '#242629' }],
    sizes: ['36', '38', '40'],
  },
  {
    id: 'cloud-puffer-white',
    sku: 'JM-PF-03',
    name: 'Aero Down Puffer — Glacier',
    category: 'Puffer Jackets',
    price: 149,
    compareAtPrice: 199,
    image: '/src/assets/images/puffer_jacket_white_1796927207058.jpg',
    isStudioBlend: true,
    studioBgHex: '#737B83',
    description:
      'Crisp glacier-chalk matte shell with seamless high-loft quilted baffles and water-repellent DWR finish.',
    fabric: '100% Technical Matte Nylon · 750-Fill Down',
    origin: 'Engineered in Milan, Italy',
    fit: 'Sculpted cropped length with adjustable hem drawcord.',
    note: 'In Stock',
    colors: [{ name: 'Glacier Chalk', hex: '#EAE8E2' }],
    sizes: ['36', '38', '40'],
  },
  {
    id: 'cloud-puffer-crimson',
    sku: 'JM-PF-04',
    name: 'Aero Down Puffer — Crimson',
    category: 'Puffer Jackets',
    price: 149,
    compareAtPrice: 199,
    image: '/src/assets/images/puffer_jacket_crimson_1796927206850.jpg',
    isStudioBlend: true,
    studioBgHex: '#76111C',
    description:
      'Deep crimson satin-twill puffer balancing vibrant pigment with minimalist matte hardware.',
    fabric: '100% Satin Twill Nylon · 750-Fill Down',
    origin: 'Engineered in Milan, Italy',
    fit: 'Cropped boxy cut with protective stand collar.',
    note: 'Limited Run',
    colors: [{ name: 'Crimson Satin', hex: '#881621' }],
    sizes: ['36', '38', '40'],
  },
  {
    id: 'belted-gabardine-trench',
    sku: 'JM-OT-05',
    name: 'Belted Gabardine Trench',
    category: 'Outerwear',
    price: 340,
    image: '/src/assets/images/product_trench_coat_1796926386732.jpg',
    imageFocus: 'object-center',
    description:
      'Water-repellent organic cotton gabardine trench tailored with a tonal waist belt and adjustable cuff tabs.',
    fabric: '100% Organic Cotton Gabardine (320 GSM)',
    origin: 'Tailored in Porto, Portugal',
    fit: 'Structured A-line silhouette for layering over knitwear.',
    note: 'In Stock',
    colors: [
      { name: 'Limestone', hex: '#C7C1B5' },
      { name: 'Deep Olive', hex: '#43463D' },
    ],
    sizes: ['S', 'M', 'L'],
  },
  {
    id: 'ribbed-merino-turtleneck',
    sku: 'JM-KN-06',
    name: 'Heavyweight Merino Turtleneck',
    category: 'Knitwear',
    price: 185,
    image: '/src/assets/images/product_merino_knit_1796926386525.jpg',
    imageFocus: 'object-center',
    description:
      'Five-gauge English rib knit spun from extra-fine non-mulesed merino wool designed to layer cleanly under cropped puffers.',
    fabric: '100% Extra-Fine Merino Wool (5-Gauge)',
    origin: 'Knitted in Modena, Italy',
    fit: 'Relaxed boxy fit with structured fold-over collar.',
    note: 'In Stock',
    colors: [
      { name: 'Warm Chalk', hex: '#EAE5DA' },
      { name: 'Espresso', hex: '#38302A' },
    ],
    sizes: ['S', 'M', 'L'],
  },
  {
    id: 'pleated-wool-trousers',
    sku: 'JM-TL-07',
    name: 'Pleated Wide-Leg Trousers',
    category: 'Tailoring',
    price: 220,
    image: '/src/assets/images/product_wool_trousers_1796926387060.jpg',
    imageFocus: 'object-center',
    description:
      'High-waisted tailored trousers with twin front pleats, pressed center creases, and a fluid wide-leg drape.',
    fabric: '100% Super 120s Wool Barathea (290 GSM)',
    origin: 'Tailored in Vilnius, Lithuania',
    fit: 'High rise, relaxed thigh, full straight leg.',
    note: 'In Stock',
    colors: [
      { name: 'Obsidian', hex: '#141413' },
      { name: 'Graphite', hex: '#4B4D4F' },
    ],
    sizes: ['S', 'M', 'L'],
  },
  {
    id: 'architectural-poplin-shirt',
    sku: 'JM-TL-08',
    name: 'Architectural Poplin Shirt',
    category: 'Tailoring',
    price: 155,
    image: '/src/assets/images/product_poplin_shirt_1796926388030.jpg',
    imageFocus: 'object-center',
    description:
      'Crisp high-density 120/2 Japanese cotton poplin shirt featuring an elongated collar and mother-of-pearl buttons.',
    fabric: '100% Organic Cotton Poplin (145 GSM)',
    origin: 'Woven in Nishijin, Japan',
    fit: 'Generous studio fit.',
    note: 'Core Essential',
    colors: [{ name: 'Optical White', hex: '#F7F7F5' }],
    sizes: ['S', 'M', 'L'],
  },
];

export const SIZE_GUIDE_ROWS = [
  { size: '36 / S', chest: '88–92 cm', waist: '70–74 cm', shoulder: '44 cm' },
  { size: '38 / M', chest: '93–98 cm', waist: '75–80 cm', shoulder: '46 cm' },
  { size: '40 / L', chest: '99–104 cm', waist: '81–86 cm', shoulder: '48 cm' },
];

export const TEXTILE_SPECS: TextileSpec[] = [
  {
    id: 'ripstop-down',
    name: '750-Fill Technical Ripstop',
    origin: 'Milan, Italy',
    weight: '42 GSM Shell',
    composition: '100% Recycled Micro-Nylon · Responsible Down',
    care: 'Cold gentle cycle · Tumble dry low with wool balls',
    description:
      'Ultra-dense micro-ripstop weave stops wind chill and light snow while keeping down loft balanced and feather-light.',
    weaveType: 'twill',
  },
  {
    id: 'merino-knit',
    name: 'Five-Gauge Merino Wool',
    origin: 'Modena, Italy',
    weight: '5-Gauge Rib',
    composition: '100% Traceable Extra-Fine Merino',
    care: 'Cold hand wash flat · Steam lightly',
    description:
      'Tightly spun long-staple merino knitted into a structured vertical rib that regulates warmth beneath outerwear.',
    weaveType: 'rib',
  },
  {
    id: 'japanese-poplin',
    name: 'High-Density Cotton Poplin',
    origin: 'Nishijin, Japan',
    weight: '145 GSM',
    composition: '100% GOTS Organic Long-Staple Cotton',
    care: 'Machine wash 30°C · Line dry in shade',
    description:
      'Double-twisted 120/2 yarn woven at high tension for a crisp, architectural drape that softens subtly over time.',
    weaveType: 'poplin',
  },
];
