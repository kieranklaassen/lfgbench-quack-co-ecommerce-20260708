import type { CartItem, OrderTotals } from "@/types/cart";
import type { CustomDuckConfig } from "@/types/customizer";
import {
  CUSTOM_BASE_PRICE_CENTS,
  ENGRAVING_FEE_CENTS,
  baseColors,
  engravingFonts,
  eyewear,
  finishes,
  hats,
  neckwear,
  findOption,
} from "@/lib/customizer-options";

export const TAX_RATE = 0.0825;

export function formatCents(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}

export function roundTaxCents(subtotalCents: number): number {
  return Math.round(subtotalCents * TAX_RATE);
}

export function computeOrderTotals(items: CartItem[]): OrderTotals {
  const subtotalCents = items.reduce(
    (sum, item) => sum + item.unitPriceCents * item.quantity,
    0,
  );
  const taxCents = roundTaxCents(subtotalCents);
  const shippingCents = 0;
  return {
    subtotalCents,
    taxCents,
    shippingCents,
    totalCents: subtotalCents + taxCents + shippingCents,
  };
}

export function computeCustomUnitPrice(config: CustomDuckConfig): number {
  const color = baseColors.find((c) => c.id === config.baseColorId);
  const hat = findOption(hats, config.hatId);
  const glasses = findOption(eyewear, config.eyewearId);
  const neck = findOption(neckwear, config.neckwearId);
  const finish = finishes.find((f) => f.id === config.finishId);
  const font = engravingFonts.find((f) => f.id === config.engraving.fontId);

  const engravingText = config.engraving.text.trim();
  const engravingFee =
    engravingText.length > 0
      ? ENGRAVING_FEE_CENTS + (font?.priceCents ?? 0)
      : 0;

  return (
    CUSTOM_BASE_PRICE_CENTS +
    (color?.priceCents ?? 0) +
    (hat && hat.id !== "none" ? hat.priceCents : 0) +
    (glasses && glasses.id !== "none" ? glasses.priceCents : 0) +
    (neck && neck.id !== "none" ? neck.priceCents : 0) +
    (finish?.priceCents ?? 0) +
    engravingFee
  );
}

export function buildCustomSummary(config: CustomDuckConfig): string {
  const color = baseColors.find((c) => c.id === config.baseColorId)?.name ?? "Ivory";
  const hat = findOption(hats, config.hatId);
  const glasses = findOption(eyewear, config.eyewearId);
  const neck = findOption(neckwear, config.neckwearId);
  const finish = finishes.find((f) => f.id === config.finishId)?.name ?? "Matte";
  const font = engravingFonts.find((f) => f.id === config.engraving.fontId)?.name;
  const parts = [`${color} base`, `${finish} finish`];
  if (hat && hat.id !== "none") parts.push(hat.name);
  if (glasses && glasses.id !== "none") parts.push(glasses.name);
  if (neck && neck.id !== "none") parts.push(neck.name);
  const text = config.engraving.text.trim();
  if (text) parts.push(`Engraved “${text}” (${font ?? "Serif"})`);
  return parts.join(" · ");
}
