"use client";

import { useState } from "react";
import Link from "next/link";
import { DuckIllustration } from "@/components/shop/duck-illustration";
import { formatCents } from "@/lib/pricing";
import { useStore } from "@/lib/store";
import type { Product } from "@/types/product";

export function ProductCard({ product }: { product: Product }) {
  const addStandard = useStore((s) => s.addStandard);
  const [adding, setAdding] = useState(false);

  async function handleAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    setAdding(true);
    addStandard(product, {
      variantId: product.variants?.[0]?.id ?? null,
      quantity: 1,
    });
    await new Promise((r) => setTimeout(r, 250));
    setAdding(false);
  }

  return (
    <article className="group flex flex-col">
      <Link href={`/shop/${product.slug}/`} className="block overflow-hidden">
        <div className="aspect-square overflow-hidden bg-[var(--surface-muted)] transition-transform duration-500 group-hover:scale-[1.01]">
          <DuckIllustration
            hue={product.imageHue}
            accent={product.accent}
            label={product.name}
            className="h-full w-full"
          />
        </div>
      </Link>
      <div className="mt-4 flex flex-1 flex-col gap-1">
        <p className="text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          {product.category}
        </p>
        <Link
          href={`/shop/${product.slug}/`}
          className="font-display text-xl text-[var(--ink)] transition-colors hover:text-[var(--brass)]"
        >
          {product.name}
        </Link>
        <p className="text-sm text-[var(--ink-muted)]">{product.description}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <p className="text-sm font-medium">{formatCents(product.priceCents)}</p>
          <button
            type="button"
            disabled={adding}
            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground hover:bg-primary/80 disabled:opacity-50"
            onClick={handleAdd}
          >
            {adding ? "Added" : "Add to Cart"}
          </button>
        </div>
      </div>
    </article>
  );
}
