import type { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: "classic-ivory",
    slug: "classic-ivory",
    name: "Classic Ivory",
    description: "The original Quack & Co. silhouette in warm ivory resin.",
    longDescription:
      "Hand-finished in a soft ivory glaze, Classic Ivory is the foundation of every Quack & Co. collection. Balanced weight, satin beak, and a collector's stamp on the base.",
    category: "Classic",
    priceCents: 3200,
    featured: true,
    imageHue: 42,
    accent: "#E8DFD0",
  },
  {
    id: "midnight-matte",
    slug: "midnight-matte",
    name: "Midnight Matte",
    description: "Deep charcoal body with a restrained matte finish.",
    longDescription:
      "Midnight Matte trades gloss for quiet depth. A charcoal body, graphite beak, and subtle sheen that reads as sculpture more than toy.",
    category: "Classic",
    priceCents: 3800,
    featured: true,
    imageHue: 220,
    accent: "#2C2F36",
    variants: [
      { id: "matte", name: "Matte", priceDeltaCents: 0, swatch: "#2C2F36" },
      { id: "satin", name: "Satin", priceDeltaCents: 400, swatch: "#3A3F4A" },
    ],
  },
  {
    id: "brass-edition",
    slug: "brass-edition",
    name: "Brass Edition",
    description: "Limited run with warm brass accents and numbered base.",
    longDescription:
      "Only two hundred Brass Edition ducks leave the atelier each season. Warm metallic accents, numbered base plate, and a presentation sleeve.",
    category: "Limited Edition",
    priceCents: 8900,
    featured: true,
    imageHue: 38,
    accent: "#B08D57",
  },
  {
    id: "obsidian-noir",
    slug: "obsidian-noir",
    name: "Obsidian Noir",
    description: "High-gloss black with a single silver eye detail.",
    longDescription:
      "Obsidian Noir is our darkest limited piece — mirror-gloss black resin with a solitary silver eye and velvet-lined nest.",
    category: "Limited Edition",
    priceCents: 9600,
    featured: false,
    imageHue: 250,
    accent: "#0D0D0F",
  },
  {
    id: "atelier-sage",
    slug: "atelier-sage",
    name: "Atelier Sage",
    description: "Muted sage glaze inspired by studio ceramics.",
    longDescription:
      "Atelier Sage borrows from studio pottery: a muted green glaze, soft orange beak, and the quiet confidence of a well-made object.",
    category: "Themed",
    priceCents: 4500,
    featured: false,
    imageHue: 120,
    accent: "#8A9A7B",
  },
  {
    id: "coastal-linen",
    slug: "coastal-linen",
    name: "Coastal Linen",
    description: "Sand-toned body with linen-texture finish.",
    longDescription:
      "Coastal Linen evokes shore light and woven fabric. A sand body, soft texture, and pale coral beak for collectors who prefer restraint.",
    category: "Themed",
    priceCents: 4800,
    featured: false,
    imageHue: 35,
    accent: "#D4C4A8",
  },
  {
    id: "heritage-crimson",
    slug: "heritage-crimson",
    name: "Heritage Crimson",
    description: "Deep muted crimson with gold-stamped crest.",
    longDescription:
      "Heritage Crimson wears a desaturated red glaze and a discreet gold crest. Formal enough for a shelf, playful enough for a desk.",
    category: "Classic",
    priceCents: 4200,
    featured: false,
    imageHue: 10,
    accent: "#7A3B3B",
  },
  {
    id: "aurora-pearl",
    slug: "aurora-pearl",
    name: "Aurora Pearl",
    description: "Iridescent pearl finish, limited seasonal release.",
    longDescription:
      "Aurora Pearl catches light with a soft iridescent shift. A seasonal limited release for collectors who chase subtle spectacle.",
    category: "Limited Edition",
    priceCents: 7800,
    featured: false,
    imageHue: 280,
    accent: "#E6E0EA",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  return products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, limit);
}

export const CATEGORIES = [
  "All",
  "Classic",
  "Limited Edition",
  "Themed",
] as const;
