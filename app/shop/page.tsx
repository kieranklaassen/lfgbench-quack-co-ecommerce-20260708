import { ShopCatalog } from "@/components/shop/shop-catalog";

export default function ShopPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="mb-10 max-w-xl">
        <h1 className="font-display text-4xl sm:text-5xl">Shop</h1>
        <p className="mt-3 text-[var(--ink-muted)]">
          Pre-finished ducks across Classic, Limited Edition, and Themed
          collections.
        </p>
      </div>
      <ShopCatalog />
    </div>
  );
}
