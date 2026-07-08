import assert from "node:assert/strict";
import { computeCustomUnitPrice, computeOrderTotals, roundTaxCents } from "./pricing";
import {
  CUSTOM_BASE_PRICE_CENTS,
  ENGRAVING_FEE_CENTS,
} from "./customizer-options";

function run() {
  const tax = roundTaxCents(10000);
  assert.equal(tax, 825);

  const custom = computeCustomUnitPrice({
    baseColorId: "brass",
    hatId: "bowler",
    eyewearId: null,
    neckwearId: null,
    finishId: "glitter",
    engraving: { text: "Ada", fontId: "script" },
  });
  // base 4500 + brass 600 + bowler 1200 + glitter 900 + engraving 800 + script 200
  assert.equal(
    custom,
    CUSTOM_BASE_PRICE_CENTS + 600 + 1200 + 900 + ENGRAVING_FEE_CENTS + 200,
  );

  const emptyEngraving = computeCustomUnitPrice({
    baseColorId: "ivory",
    hatId: null,
    eyewearId: null,
    neckwearId: null,
    finishId: "matte",
    engraving: { text: "   ", fontId: "serif" },
  });
  assert.equal(emptyEngraving, CUSTOM_BASE_PRICE_CENTS);

  const totals = computeOrderTotals([
    {
      type: "standard",
      lineId: "1",
      productId: "a",
      slug: "a",
      name: "A",
      variantId: null,
      variantName: null,
      unitPriceCents: 3200,
      quantity: 2,
      imageHue: 1,
      accent: "#fff",
    },
  ]);
  assert.equal(totals.subtotalCents, 6400);
  assert.equal(totals.taxCents, roundTaxCents(6400));
  assert.equal(totals.shippingCents, 0);
  assert.equal(totals.totalCents, 6400 + totals.taxCents);

  console.log("pricing.test.ts passed");
}

run();
