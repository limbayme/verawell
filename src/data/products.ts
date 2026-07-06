export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  price: number;
  compareAtPrice?: number;
  rating: number;
  reviewCount: number;
  images: string[];
  description: string;
  features: string[];
  materials: string;
  dimensions: string;
  weight: string;
  assembly: string;
  colors: { name: string; hex: string }[];
  badge?: string;
  klarnaPrice: number;
}

export const products: Product[] = [
  {
    id: '1',
    slug: 'nordic-round-coffee-table',
    name: 'Nordic Round Coffee Table',
    category: 'Living Room',
    categorySlug: 'living-room',
    price: 79,
    compareAtPrice: 238,
    rating: 4.8,
    reviewCount: 327,
    images: [
      'https://images.unsplash.com/photo-1567016432779-094069958ea5?w=1200&q=80',
      'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=1200&q=80',
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200&q=80',
      'https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=1200&q=80',
    ],
    description:
      'A sculptural coffee table that anchors your living space with quiet confidence. The matte black steel frame supports a smooth-engineered top, designed for daily life — coffee cups, books, resting feet. Looks like 238€. Feels like home.',
    features: [
      'Matte black carbon steel frame',
      'Scratch-resistant engineered top',
      'Nested set of 2 (large + small)',
      '15-minute tool-free assembly',
      'FSC-certified packaging',
    ],
    materials: 'Carbon steel frame, MDF top with melamine coating',
    dimensions: 'Large: 80cm dia × 45cm H | Small: 50cm dia × 40cm H',
    weight: '12.5 kg',
    assembly: 'Tool-free, 15 minutes',
    colors: [
      { name: 'Matte Black', hex: '#2C2C2A' },
      { name: 'Warm Oak', hex: '#C4A265' },
      { name: 'Sage Green', hex: '#9CAF88' },
    ],
    badge: 'Bestseller',
    klarnaPrice: 19.75,
  },
  {
    id: '2',
    slug: 'soft-curve-dining-chair',
    name: 'Soft Curve Dining Chair (Set of 2)',
    category: 'Dining',
    categorySlug: 'living-room',
    price: 129,
    compareAtPrice: 460,
    rating: 4.7,
    reviewCount: 214,
    images: [
      'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=1200&q=80',
      'https://images.unsplash.com/photo-1503602642458-232111445657?w=1200&q=80',
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=1200&q=80',
      'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=1200&q=80',
    ],
    description:
      'Designed for long dinners and longer conversations. The curved PU leather seat cradles you in comfort while the bentwood frame adds Scandinavian elegance. Sold as a set of 2 — because good chairs should come in pairs.',
    features: [
      'Set of 2 chairs',
      'Premium PU leather, waterproof & stain-resistant',
      'Ergonomic curved backrest',
      'Solid oak bentwood frame',
      'Stackable for easy storage',
      'FSC-certified wood',
    ],
    materials: 'PU leather upholstery, solid oak bentwood frame, high-density foam',
    dimensions: '48cm W × 52cm D × 82cm H | Seat height: 45cm',
    weight: '6.2 kg per chair',
    assembly: '4 screws, 5 minutes per chair',
    colors: [
      { name: 'Walnut Brown', hex: '#6B4F3A' },
      { name: 'Charcoal Grey', hex: '#4A4A4A' },
      { name: 'Cream White', hex: '#F5F0E8' },
    ],
    badge: 'Set of 2',
    klarnaPrice: 32.25,
  },
  {
    id: '3',
    slug: 'minimal-tv-console',
    name: 'Minimal TV Console 1.7m',
    category: 'Living Room',
    categorySlug: 'living-room',
    price: 119,
    compareAtPrice: 256,
    rating: 4.6,
    reviewCount: 158,
    images: [
      'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=1200&q=80',
      'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=1200&q=80',
      'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=1200&q=80',
      'https://images.unsplash.com/photo-1567016432779-094069958ea5?w=1200&q=80',
    ],
    description:
      'A clean-lined TV console that disappears under your screen while quietly holding everything else. Two spacious drawers, cable management, and a matte oak finish that pairs with any style.',
    features: [
      '1.7m wide, fits TVs up to 75"',
      'Two soft-close drawers',
      'Built-in cable management',
      'High-density engineered wood',
      'Matte oak melamine finish',
    ],
    materials: 'E0-grade MDF, oak melamine finish, metal drawer slides',
    dimensions: '170cm W × 40cm D × 45cm H',
    weight: '24 kg',
    assembly: '20 minutes, Allen key included',
    colors: [
      { name: 'Warm Oak', hex: '#C4A265' },
      { name: 'Matte Black', hex: '#2C2C2A' },
      { name: 'White Ash', hex: '#E8E6E0' },
    ],
    klarnaPrice: 29.75,
  },
  {
    id: '4',
    slug: 'ergo-mesh-office-chair',
    name: 'Ergo Mesh Office Chair',
    category: 'Office',
    categorySlug: 'living-room',
    price: 89,
    compareAtPrice: 240,
    rating: 4.7,
    reviewCount: 489,
    images: [
      'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=1200&q=80',
      'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=1200&q=80',
      'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=1200&q=80',
      'https://images.unsplash.com/photo-1503602642458-232111445657?w=1200&q=80',
    ],
    description:
      'The office chair that doesn\'t look like an office chair. Breathable mesh back, adjustable lumbar support, and a silhouette that works in any room. Because working from home should feel like home.',
    features: [
      'Breathable high-back mesh',
      'Adjustable lumbar support',
      '360° swivel with smooth casters',
      'Height-adjustable seat (42-52cm)',
      'Weight capacity: 120kg',
      'Tool-free assembly',
    ],
    materials: 'Mesh back, PU seat cushion, steel base, nylon casters',
    dimensions: '65cm W × 65cm D × 100-115cm H',
    weight: '14 kg',
    assembly: 'Tool-free, 10 minutes',
    colors: [
      { name: 'Classic Black', hex: '#2C2C2A' },
      { name: 'Ocean Blue', hex: '#185FA5' },
      { name: 'Sage Green', hex: '#9CAF88' },
    ],
    badge: 'Bestseller',
    klarnaPrice: 22.25,
  },
  {
    id: '5',
    slug: 'floating-nightstand',
    name: 'Floating Nightstand with LED',
    category: 'Bedroom',
    categorySlug: 'living-room',
    price: 69,
    compareAtPrice: 150,
    rating: 4.5,
    reviewCount: 203,
    images: [
      'https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=1200&q=80',
      'https://images.unsplash.com/photo-1567016432779-094069958ea5?w=1200&q=80',
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200&q=80',
      'https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=1200&q=80',
    ],
    description:
      'A wall-mounted nightstand that floats beside your bed, freeing floor space while adding a warm LED glow. Two hidden drawers for everything you reach for at night.',
    features: [
      'Wall-mounted, floating design',
      'Built-in warm LED strip (USB powered)',
      'Two soft-close drawers',
      'Hidden mounting hardware',
      'Matte oak finish',
    ],
    materials: 'E0-grade MDF, oak melamine, LED strip',
    dimensions: '40cm W × 30cm D × 35cm H',
    weight: '6.8 kg',
    assembly: 'Wall mount, 15 minutes',
    colors: [
      { name: 'Warm Oak', hex: '#C4A265' },
      { name: 'Matte Black', hex: '#2C2C2A' },
      { name: 'White Ash', hex: '#E8E6E0' },
    ],
    klarnaPrice: 17.25,
  },
  {
    id: '6',
    slug: 'convertible-sofa-bed',
    name: 'Convertible Sofa Bed 2-Seater',
    category: 'Sofa Bed',
    categorySlug: 'living-room',
    price: 299,
    compareAtPrice: 899,
    rating: 4.6,
    reviewCount: 178,
    images: [
      'https://images.unsplash.com/photo-1567016432779-094069958ea5?w=1200&q=80',
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&q=80',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=1200&q=80',
      'https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=1200&q=80',
    ],
    description:
      'A sofa by day, a bed by night, and always a statement piece. The stain-resistant tech fabric shrugs off spills while the memory foam seat holds its shape through every Netflix marathon and overnight guest.',
    features: [
      '2-seater sofa → single bed (converts in 10 seconds)',
      'Stain-resistant tech fabric (waterproof, wipe-clean)',
      'High-density memory foam cushion',
      'Hidden storage compartment',
      'Solid wood frame, 10-year warranty',
      'FSC-certified wood',
    ],
    materials: 'Tech fabric upholstery, memory foam, solid pine wood frame',
    dimensions: 'Sofa: 180cm W × 85cm D × 75cm H | Bed: 180cm × 105cm',
    weight: '38 kg',
    assembly: '20 minutes, legs only',
    colors: [
      { name: 'Oatmeal Grey', hex: '#D4CFC5' },
      { name: 'Forest Green', hex: '#3A5A40' },
      { name: 'Dusty Blue', hex: '#6B8CAE' },
    ],
    badge: 'Multifunctional',
    klarnaPrice: 74.75,
  },
];

export const categories = [
  {
    name: 'Living Room',
    slug: 'living-room',
    description: 'Coffee tables, TV consoles & more',
    image: 'https://images.unsplash.com/photo-1567016432779-094069958ea5?w=800&q=80',
  },
  {
    name: 'Dining',
    slug: 'dining',
    description: 'Chairs, tables & dining sets',
    image: 'https://images.unsplash.com/photo-1503602642458-232111445657?w=800&q=80',
  },
  {
    name: 'Bedroom',
    slug: 'bedroom',
    description: 'Nightstands, storage & comfort',
    image: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=800&q=80',
  },
  {
    name: 'Office',
    slug: 'office',
    description: 'Chairs, desks & ergonomics',
    image: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=800&q=80',
  },
  {
    name: 'Sofa Bed',
    slug: 'sofa-bed',
    description: 'Multifunctional living',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(currentId: string, limit = 4): Product[] {
  return products.filter((p) => p.id !== currentId).slice(0, limit);
}
