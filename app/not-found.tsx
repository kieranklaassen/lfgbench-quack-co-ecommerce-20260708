import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="font-display text-4xl">Page not found</h1>
      <p className="mt-3 text-[var(--ink-muted)]">
        That duck has flown. Return to the shop to keep browsing.
      </p>
      <Link
        href="/shop/"
        className="mt-8 inline-flex min-h-11 items-center rounded-lg bg-primary px-5 text-sm text-primary-foreground"
      >
        Back to Shop
      </Link>
    </div>
  );
}
