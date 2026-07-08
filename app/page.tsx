import Link from "next/link";
import { DuckIllustration } from "@/components/shop/duck-illustration";
import { getFeaturedProducts } from "@/lib/products";
import { formatCents } from "@/lib/pricing";

export default function HomePage() {
  const featured = getFeaturedProducts();

  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[linear-gradient(120deg,#f7f5f2_0%,#efe8dc_45%,#e7ece4_100%)]" />
          <div className="absolute -right-20 top-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(176,141,87,0.18),transparent_65%)]" />
        </div>
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:py-28">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[var(--brass)]">
              Artisan collectibles
            </p>
            <h1 className="mt-4 font-display text-5xl leading-[1.05] text-[var(--ink)] sm:text-6xl lg:text-7xl">
              Quack &amp; Co.
            </h1>
            <p className="mt-6 max-w-md text-lg text-[var(--ink-muted)]">
              The Bentley of rubber ducks — minimalist luxury for collectors who
              prefer quiet craft over kitsch.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/shop/"
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground hover:bg-primary/80"
              >
                Shop the collection
              </Link>
              <Link
                href="/customize/"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-border bg-background px-6 text-sm font-medium hover:bg-muted"
              >
                Customize a duck
              </Link>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md overflow-hidden shadow-[0_30px_80px_-40px_rgba(26,26,26,0.45)]">
            <DuckIllustration
              hue={42}
              accent="#E8DFD0"
              className="aspect-square w-full"
              label="Featured Quack & Co. duck"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          {[
            {
              title: "Quiet quality",
              body: "Resin, glaze, and weight tuned for the shelf — not the bathtub aisle.",
            },
            {
              title: "Made to order",
              body: "Commission a custom duck with color, finish, accessories, and engraving.",
            },
            {
              title: "Collector editions",
              body: "Limited runs with numbered bases and presentation sleeves.",
            },
          ].map((item) => (
            <div key={item.title} className="border-t border-[var(--line)] pt-6">
              <h2 className="font-display text-2xl">{item.title}</h2>
              <p className="mt-3 text-[var(--ink-muted)]">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-[var(--line)] bg-[var(--surface)]">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-3xl sm:text-4xl">Featured</h2>
            <Link
              href="/shop/"
              className="text-sm text-[var(--ink-muted)] underline-offset-4 hover:underline"
            >
              View all
            </Link>
          </div>
          <div className="mt-10 grid gap-10 sm:grid-cols-3">
            {featured.map((product) => (
              <Link key={product.id} href={`/shop/${product.slug}/`} className="group">
                <div className="aspect-square overflow-hidden bg-[var(--surface-muted)]">
                  <DuckIllustration
                    hue={product.imageHue}
                    accent={product.accent}
                    className="h-full w-full transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <p className="mt-4 font-display text-2xl">{product.name}</p>
                <p className="text-sm text-[var(--ink-muted)]">
                  {formatCents(product.priceCents)}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
