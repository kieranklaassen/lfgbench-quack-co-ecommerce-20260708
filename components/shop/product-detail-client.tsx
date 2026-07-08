"use client";

import { useState } from "react";
import Link from "next/link";
import { DuckIllustration } from "@/components/shop/duck-illustration";
import { formatCents } from "@/lib/pricing";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/product";

export function ProductDetailClient({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const addStandard = useStore((s) => s.addStandard);
  const [variantId, setVariantId] = useState(
    product.variants?.[0]?.id ?? null,
  );
  const [qty, setQty] = useState(1);
  const [adding, setAdding] = useState(false);

  const variant = product.variants?.find((v) => v.id === variantId);
  const unitPrice = product.priceCents + (variant?.priceDeltaCents ?? 0);

  async function handleAdd() {
    setAdding(true);
    addStandard(product, { variantId, quantity: qty });
    await new Promise((r) => setTimeout(r, 350));
    setAdding(false);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="overflow-hidden bg-[var(--surface-muted)]">
          <DuckIllustration
            hue={product.imageHue}
            accent={product.accent}
            label={product.name}
            className="aspect-square w-full"
          />
        </div>
        <div className="flex flex-col">
          <p className="text-xs uppercase tracking-[0.16em] text-[var(--ink-muted)]">
            {product.category}
          </p>
          <h1 className="mt-3 font-display text-4xl text-[var(--ink)] sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-4 text-lg text-[var(--ink-muted)]">
            {product.longDescription}
          </p>
          <p className="mt-6 text-2xl font-medium">{formatCents(unitPrice)}</p>

          {product.variants && product.variants.length > 0 ? (
            <div className="mt-8">
              <p className="mb-3 text-sm font-medium">Finish</p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setVariantId(v.id)}
                    className={cn(
                      "min-h-11 rounded-md border px-4 text-sm",
                      variantId === v.id
                        ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--background)]"
                        : "border-[var(--line)] text-[var(--ink-muted)]",
                    )}
                  >
                    {v.name}
                    {v.priceDeltaCents > 0
                      ? ` (+${formatCents(v.priceDeltaCents)})`
                      : ""}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          <div className="mt-8">
            <p className="mb-3 text-sm font-medium">Quantity</p>
            <div className="inline-flex items-center border border-[var(--line)]">
              <button
                type="button"
                className="flex min-h-11 min-w-11 items-center justify-center"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="min-w-10 text-center text-sm">{qty}</span>
              <button
                type="button"
                className="flex min-h-11 min-w-11 items-center justify-center"
                onClick={() => setQty((q) => Math.min(99, q + 1))}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          <button
            type="button"
            className="mt-8 inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground hover:bg-primary/80 disabled:opacity-50 sm:w-auto sm:min-w-56"
            disabled={adding}
            onClick={handleAdd}
          >
            {adding ? "Adding…" : "Add to Cart"}
          </button>
        </div>
      </div>

      {related.length > 0 ? (
        <section className="mt-20">
          <h2 className="font-display text-3xl">Related</h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-3">
            {related.map((item) => (
              <Link key={item.id} href={`/shop/${item.slug}/`} className="group">
                <div className="aspect-square overflow-hidden bg-[var(--surface-muted)]">
                  <DuckIllustration
                    hue={item.imageHue}
                    accent={item.accent}
                    className="h-full w-full transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <p className="mt-3 font-display text-xl">{item.name}</p>
                <p className="text-sm text-[var(--ink-muted)]">
                  {formatCents(item.priceCents)}
                </p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
