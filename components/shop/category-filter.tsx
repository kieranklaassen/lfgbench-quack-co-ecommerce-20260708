"use client";

import { cn } from "@/lib/utils";

const filters = ["All", "Classic", "Limited Edition", "Themed"] as const;

export type ShopFilter = (typeof filters)[number];

export function CategoryFilter({
  value,
  onChange,
}: {
  value: ShopFilter;
  onChange: (value: ShopFilter) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2" role="tablist" aria-label="Category">
      {filters.map((filter) => (
        <button
          key={filter}
          type="button"
          role="tab"
          aria-selected={value === filter}
          onClick={() => onChange(filter)}
          className={cn(
            "min-h-11 rounded-md border px-4 text-sm transition-colors",
            value === filter
              ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--background)]"
              : "border-[var(--line)] bg-transparent text-[var(--ink-muted)] hover:border-[var(--ink)] hover:text-[var(--ink)]",
          )}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}
