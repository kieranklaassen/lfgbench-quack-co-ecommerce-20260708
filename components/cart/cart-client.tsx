"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { DuckIllustration } from "@/components/shop/duck-illustration";
import { computeOrderTotals, formatCents } from "@/lib/pricing";
import { baseColors } from "@/lib/customizer-options";
import { useStore } from "@/lib/store";
import type { CartItem } from "@/types/cart";

function OrderSummary({ items }: { items: CartItem[] }) {
  const totals = computeOrderTotals(items);
  return (
    <div className="border border-[var(--line)] bg-[var(--surface)] p-5">
      <h2 className="font-display text-2xl">Order summary</h2>
      <dl className="mt-4 space-y-2 text-sm">
        <div className="flex justify-between">
          <dt className="text-[var(--ink-muted)]">Subtotal</dt>
          <dd>{formatCents(totals.subtotalCents)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-[var(--ink-muted)]">Estimated tax (8.25%)</dt>
          <dd>{formatCents(totals.taxCents)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-[var(--ink-muted)]">Shipping</dt>
          <dd>Free</dd>
        </div>
        <div className="flex justify-between border-t border-[var(--line)] pt-3 text-base font-medium">
          <dt>Total</dt>
          <dd>{formatCents(totals.totalCents)}</dd>
        </div>
      </dl>
    </div>
  );
}

export function CartClient() {
  const items = useStore((s) => s.items);
  const hasHydrated = useStore((s) => s.hasHydrated);
  const updateQty = useStore((s) => s.updateQty);
  const removeItem = useStore((s) => s.removeItem);
  const [pendingRemove, setPendingRemove] = useState<string | null>(null);

  if (!hasHydrated) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <p className="text-[var(--ink-muted)]">Loading cart…</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6">
        <h1 className="font-display text-4xl">Your cart is empty</h1>
        <p className="mt-3 text-[var(--ink-muted)]">
          Browse the collection or commission a custom duck.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link
            href="/shop/"
            className="inline-flex min-h-11 items-center rounded-lg bg-primary px-5 text-sm text-primary-foreground"
          >
            Shop
          </Link>
          <Link
            href="/customize/"
            className="inline-flex min-h-11 items-center rounded-lg border border-border px-5 text-sm"
          >
            Customize
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="font-display text-4xl sm:text-5xl">Cart</h1>
      <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_0.8fr]">
        <ul className="space-y-6">
          {items.map((item) => (
            <li
              key={item.lineId}
              className="flex flex-col gap-4 border-b border-[var(--line)] pb-6 sm:flex-row"
            >
              <div className="h-28 w-28 shrink-0 overflow-hidden bg-[var(--surface-muted)]">
                {item.type === "standard" ? (
                  <DuckIllustration
                    hue={item.imageHue}
                    accent={item.accent}
                    className="h-full w-full"
                  />
                ) : (
                  <DuckIllustration
                    hue={42}
                    accent={
                      baseColors.find((c) => c.id === item.config.baseColorId)
                        ?.hex ?? "#E8DFD0"
                    }
                    className="h-full w-full"
                    label="Custom duck"
                  />
                )}
              </div>
              <div className="flex flex-1 flex-col gap-2">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-display text-xl">{item.name}</p>
                    {item.type === "standard" && item.variantName ? (
                      <p className="text-sm text-[var(--ink-muted)]">
                        {item.variantName}
                      </p>
                    ) : null}
                    {item.type === "custom" ? (
                      <p className="mt-1 text-sm text-[var(--ink-muted)]">
                        {item.summary}
                      </p>
                    ) : null}
                  </div>
                  <p className="text-sm font-medium">
                    {formatCents(item.unitPriceCents * item.quantity)}
                  </p>
                </div>
                <div className="mt-auto flex flex-wrap items-center gap-4">
                  <div className="inline-flex items-center border border-[var(--line)]">
                    <button
                      type="button"
                      className="flex min-h-11 min-w-11 items-center justify-center"
                      onClick={() =>
                        updateQty(item.lineId, Math.max(1, item.quantity - 1))
                      }
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="min-w-8 text-center text-sm">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      className="flex min-h-11 min-w-11 items-center justify-center"
                      onClick={() =>
                        updateQty(item.lineId, Math.min(99, item.quantity + 1))
                      }
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    className="min-h-11 text-sm text-[var(--ink-muted)] underline-offset-4 hover:underline"
                    onClick={() => setPendingRemove(item.lineId)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <div className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <OrderSummary items={items} />
          <Link
            href="/checkout/shipping/"
            className="inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-primary text-sm font-medium text-primary-foreground hover:bg-primary/80"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>

      <Dialog
        open={pendingRemove !== null}
        onOpenChange={(open) => {
          if (!open) setPendingRemove(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Remove item?</DialogTitle>
            <DialogDescription>
              This will remove the item from your cart.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setPendingRemove(null)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                if (pendingRemove) removeItem(pendingRemove);
                setPendingRemove(null);
              }}
            >
              Remove
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export { OrderSummary };
