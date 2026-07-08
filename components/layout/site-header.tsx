"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useItemCount } from "@/lib/store";
import { cn } from "@/lib/utils";

const links = [
  { href: "/shop/", label: "Shop" },
  { href: "/customize/", label: "Customize" },
  { href: "/about/", label: "About" },
];

export function SiteHeader() {
  const count = useItemCount();

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[color-mix(in_oklab,var(--background)_92%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="font-[family-name:var(--font-display)] text-xl tracking-tight text-[var(--ink)] sm:text-2xl"
        >
          Quack &amp; Co.
        </Link>
        <nav className="flex items-center gap-1 sm:gap-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hidden min-h-11 items-center px-2 text-sm text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)] sm:inline-flex"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/cart/"
            className={cn(
              "relative inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-[var(--ink)]",
              "hover:bg-[var(--surface-muted)]",
            )}
            aria-label={`Cart, ${count} items`}
          >
            <ShoppingBag className="h-5 w-5" />
            {count > 0 ? (
              <span className="absolute right-1 top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--ink)] px-1 text-[10px] font-medium text-[var(--background)]">
                {count}
              </span>
            ) : null}
          </Link>
        </nav>
      </div>
      <div className="flex gap-1 border-t border-[var(--line)] px-4 py-1 sm:hidden">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="inline-flex min-h-11 flex-1 items-center justify-center text-xs text-[var(--ink-muted)]"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[var(--line)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-10 text-sm text-[var(--ink-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="font-[family-name:var(--font-display)] text-[var(--ink)]">
          Quack &amp; Co.
        </p>
        <p>Collectible rubber ducks, finished by hand.</p>
      </div>
    </footer>
  );
}
