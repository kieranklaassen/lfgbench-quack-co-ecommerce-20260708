export type ProductCategory = "Classic" | "Limited Edition" | "Themed";

export interface ProductVariant {
  id: string;
  name: string;
  priceDeltaCents: number;
  swatch: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  longDescription: string;
  category: ProductCategory;
  priceCents: number;
  featured: boolean;
  imageHue: number;
  accent: string;
  variants?: ProductVariant[];
}
