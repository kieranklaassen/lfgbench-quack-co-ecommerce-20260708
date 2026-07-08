"use client";

import { useMemo, useState } from "react";
import { CategoryFilter, type ShopFilter } from "@/components/shop/category-filter";
import { ProductCard } from "@/components/shop/product-card";
import { products } from "@/lib/products";
import { Button } from "@/components/ui/button";

export function ShopCatalog() {
  const [filter, setFilter] = useState<ShopFilter>("All");

  const filtered = useMemo(() => {
    if (filter === "All") return products;
    return products.filter((p) => p.category === filter);
  }, [filter]);

  return (
    <div className="space-y-10">
      <CategoryFilter value={filter} onChange={setFilter} />
      {filtered.length === 0 ? (
        <div className="rounded-md border border-[var(--line)] bg-[var(--surface)] px-6 py-16 text-center">
          <p className="text-[var(--ink-muted)]">No ducks in this category.</p>
          <Button
            type="button"
            variant="outline"
            className="mt-4 min-h-11"
            onClick={() => setFilter("All")}
          >
            Clear filters
          </Button>
        </div>
      ) : (
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
