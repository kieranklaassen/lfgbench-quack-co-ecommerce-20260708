import type { ColorOption, CustomizerOption } from "@/types/customizer";

export const CUSTOM_BASE_PRICE_CENTS = 4500;
export const ENGRAVING_FEE_CENTS = 800;

export const baseColors: ColorOption[] = [
  { id: "ivory", name: "Ivory", hex: "#E8DFD0", priceCents: 0 },
  { id: "charcoal", name: "Charcoal", hex: "#2C2F36", priceCents: 0 },
  { id: "sage", name: "Sage", hex: "#8A9A7B", priceCents: 200 },
  { id: "crimson", name: "Crimson", hex: "#7A3B3B", priceCents: 200 },
  { id: "pearl", name: "Pearl", hex: "#E6E0EA", priceCents: 400 },
  { id: "brass", name: "Brass", hex: "#B08D57", priceCents: 600 },
];

export const hats: CustomizerOption[] = [
  { id: "none", name: "None", priceCents: 0 },
  { id: "bowler", name: "Bowler Hat", priceCents: 1200 },
  { id: "beret", name: "Atelier Beret", priceCents: 900 },
  { id: "top-hat", name: "Top Hat", priceCents: 1500 },
];

export const eyewear: CustomizerOption[] = [
  { id: "none", name: "None", priceCents: 0 },
  { id: "spectacles", name: "Wire Spectacles", priceCents: 800 },
  { id: "monocle", name: "Monocle", priceCents: 1100 },
  { id: "sunglasses", name: "Tinted Lenses", priceCents: 900 },
];

export const neckwear: CustomizerOption[] = [
  { id: "none", name: "None", priceCents: 0 },
  { id: "bow-tie", name: "Silk Bow Tie", priceCents: 700 },
  { id: "scarf", name: "Linen Scarf", priceCents: 600 },
  { id: "pendant", name: "Brass Pendant", priceCents: 1000 },
];

export const finishes: CustomizerOption[] = [
  { id: "matte", name: "Matte", priceCents: 0 },
  { id: "glossy", name: "Glossy", priceCents: 500 },
  { id: "glitter", name: "Glitter", priceCents: 900 },
];

export const engravingFonts: CustomizerOption[] = [
  { id: "serif", name: "Serif", priceCents: 0 },
  { id: "sans", name: "Sans", priceCents: 0 },
  { id: "script", name: "Script", priceCents: 200 },
];

export function findOption(
  options: CustomizerOption[],
  id: string | null,
): CustomizerOption | undefined {
  if (!id || id === "none") return options.find((o) => o.id === "none");
  return options.find((o) => o.id === id);
}
