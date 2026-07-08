"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { CartItem, CustomCartItem, StandardCartItem } from "@/types/cart";
import type { CustomDuckConfig } from "@/types/customizer";
import type {
  BillingDraft,
  LastOrder,
  ShippingDraft,
} from "@/types/checkout";
import type { Product } from "@/types/product";
import {
  buildCustomSummary,
  computeCustomUnitPrice,
  computeOrderTotals,
} from "@/lib/pricing";

function newLineId(): string {
  return `line_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function generateOrderNumber(): string {
  const stamp = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `QC-${stamp}-${rand}`;
}

const emptyBilling: BillingDraft = {
  sameAsShipping: true,
  fullName: "",
  street: "",
  city: "",
  state: "",
  zip: "",
  country: "United States",
};

interface StoreState {
  items: CartItem[];
  shipping: ShippingDraft | null;
  billing: BillingDraft;
  lastOrder: LastOrder | null;
  hasHydrated: boolean;
  setHasHydrated: (value: boolean) => void;
  addStandard: (
    product: Product,
    opts?: { variantId?: string | null; quantity?: number },
  ) => void;
  addCustom: (config: CustomDuckConfig, quantity?: number) => void;
  updateQty: (lineId: string, quantity: number) => void;
  removeItem: (lineId: string) => void;
  clearCart: () => void;
  setShipping: (shipping: ShippingDraft) => void;
  setBilling: (billing: BillingDraft) => void;
  placeOrder: (cardLast4: string) => LastOrder | null;
  clearCheckoutDraft: () => void;
  itemCount: () => number;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      items: [],
      shipping: null,
      billing: emptyBilling,
      lastOrder: null,
      hasHydrated: false,
      setHasHydrated: (value) => set({ hasHydrated: value }),
      itemCount: () =>
        get().items.reduce((sum, item) => sum + item.quantity, 0),
      addStandard: (product, opts) => {
        const quantity = Math.min(99, Math.max(1, opts?.quantity ?? 1));
        const variantId = opts?.variantId ?? null;
        const variant = product.variants?.find((v) => v.id === variantId);
        const unitPriceCents =
          product.priceCents + (variant?.priceDeltaCents ?? 0);

        set((state) => {
          const existing = state.items.find(
            (item): item is StandardCartItem =>
              item.type === "standard" &&
              item.productId === product.id &&
              item.variantId === variantId,
          );
          if (existing) {
            return {
              lastOrder: null,
              items: state.items.map((item) =>
                item.lineId === existing.lineId
                  ? {
                      ...item,
                      quantity: Math.min(99, item.quantity + quantity),
                    }
                  : item,
              ),
            };
          }
          const line: StandardCartItem = {
            type: "standard",
            lineId: newLineId(),
            productId: product.id,
            slug: product.slug,
            name: product.name,
            variantId,
            variantName: variant?.name ?? null,
            unitPriceCents,
            quantity,
            imageHue: product.imageHue,
            accent: product.accent,
          };
          return { items: [...state.items, line], lastOrder: null };
        });
      },
      addCustom: (config, quantity = 1) => {
        const qty = Math.min(99, Math.max(1, quantity));
        const line: CustomCartItem = {
          type: "custom",
          lineId: newLineId(),
          name: "Custom Atelier Duck",
          config,
          unitPriceCents: computeCustomUnitPrice(config),
          quantity: qty,
          summary: buildCustomSummary(config),
        };
        set((state) => ({ items: [...state.items, line], lastOrder: null }));
      },
      updateQty: (lineId, quantity) => {
        const qty = Math.min(99, Math.max(1, quantity));
        set((state) => ({
          items: state.items.map((item) =>
            item.lineId === lineId ? { ...item, quantity: qty } : item,
          ),
        }));
      },
      removeItem: (lineId) => {
        set((state) => ({
          items: state.items.filter((item) => item.lineId !== lineId),
        }));
      },
      clearCart: () => set({ items: [] }),
      setShipping: (shipping) => set({ shipping }),
      setBilling: (billing) => set({ billing }),
      clearCheckoutDraft: () =>
        set({ shipping: null, billing: emptyBilling }),
      placeOrder: (cardLast4) => {
        const { items, shipping, billing, lastOrder } = get();
        if (!shipping || items.length === 0) return null;
        if (lastOrder) return lastOrder;
        const order: LastOrder = {
          orderNumber: generateOrderNumber(),
          placedAt: new Date().toISOString(),
          items: items.map((item) => ({ ...item })),
          shipping: { ...shipping },
          billing: { ...billing },
          totals: computeOrderTotals(items),
          cardLast4,
        };
        set({ lastOrder: order });
        return order;
      },
    }),
    {
      name: "quack-cart-v1",
      // Persist cart + checkout draft via localStorage (survives hard refresh).
      skipHydration: true,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        items: state.items,
        shipping: state.shipping,
        billing: state.billing,
        lastOrder: state.lastOrder,
      }),
    },
  ),
);

export function useItemCount(): number {
  return useStore((s) =>
    s.hasHydrated ? s.items.reduce((sum, i) => sum + i.quantity, 0) : 0,
  );
}
