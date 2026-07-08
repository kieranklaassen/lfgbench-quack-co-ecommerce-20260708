import type { CustomDuckConfig } from "./customizer";

export interface StandardCartItem {
  type: "standard";
  lineId: string;
  productId: string;
  slug: string;
  name: string;
  variantId: string | null;
  variantName: string | null;
  unitPriceCents: number;
  quantity: number;
  imageHue: number;
  accent: string;
}

export interface CustomCartItem {
  type: "custom";
  lineId: string;
  name: string;
  config: CustomDuckConfig;
  unitPriceCents: number;
  quantity: number;
  summary: string;
}

export type CartItem = StandardCartItem | CustomCartItem;

export interface OrderTotals {
  subtotalCents: number;
  taxCents: number;
  shippingCents: number;
  totalCents: number;
}
