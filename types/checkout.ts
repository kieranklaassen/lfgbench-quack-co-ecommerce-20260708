import type { CartItem, OrderTotals } from "./cart";

export interface AddressFields {
  fullName: string;
  email: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

export interface ShippingDraft extends AddressFields {}

export interface BillingDraft {
  sameAsShipping: boolean;
  fullName: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

export interface LastOrder {
  orderNumber: string;
  placedAt: string;
  items: CartItem[];
  shipping: ShippingDraft;
  billing: BillingDraft;
  totals: OrderTotals;
  cardLast4: string;
}
