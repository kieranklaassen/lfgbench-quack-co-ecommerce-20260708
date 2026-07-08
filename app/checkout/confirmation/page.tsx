"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckoutProgress } from "@/components/checkout/checkout-progress";
import { formatCents } from "@/lib/pricing";
import { useStore } from "@/lib/store";

export default function ConfirmationPage() {
  const router = useRouter();
  const hasHydrated = useStore((s) => s.hasHydrated);
  const lastOrder = useStore((s) => s.lastOrder);
  const clearCart = useStore((s) => s.clearCart);
  const clearCheckoutDraft = useStore((s) => s.clearCheckoutDraft);
  const cleared = useRef(false);

  useEffect(() => {
    if (!hasHydrated) return;
    if (!lastOrder) {
      router.replace("/shop/");
      return;
    }
    if (cleared.current) return;
    cleared.current = true;
    clearCart();
    clearCheckoutDraft();
  }, [hasHydrated, lastOrder, router, clearCart, clearCheckoutDraft]);

  if (!hasHydrated) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <p className="text-[var(--ink-muted)]">Loading confirmation…</p>
      </div>
    );
  }

  if (!lastOrder) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <p className="text-[var(--ink-muted)]">Redirecting…</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <CheckoutProgress current={3} />
      <p className="text-xs uppercase tracking-[0.18em] text-[var(--brass)]">
        Order confirmed
      </p>
      <h1 className="mt-3 font-display text-4xl sm:text-5xl">
        Thank you for collecting with us.
      </h1>
      <p className="mt-4 text-[var(--ink-muted)]">
        Order <span className="font-medium text-[var(--ink)]">{lastOrder.orderNumber}</span>{" "}
        is confirmed. A mock receipt would arrive at {lastOrder.shipping.email}.
      </p>

      <div className="mt-10 space-y-8 border border-[var(--line)] bg-[var(--surface)] p-6">
        <section>
          <h2 className="font-display text-2xl">Items</h2>
          <ul className="mt-4 space-y-3">
            {lastOrder.items.map((item) => (
              <li
                key={item.lineId}
                className="flex justify-between gap-4 text-sm"
              >
                <div>
                  <p className="font-medium">
                    {item.name} × {item.quantity}
                  </p>
                  {item.type === "custom" ? (
                    <p className="text-[var(--ink-muted)]">{item.summary}</p>
                  ) : item.variantName ? (
                    <p className="text-[var(--ink-muted)]">{item.variantName}</p>
                  ) : null}
                </div>
                <p>{formatCents(item.unitPriceCents * item.quantity)}</p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-display text-2xl">Shipping</h2>
          <p className="mt-3 text-sm text-[var(--ink-muted)]">
            {lastOrder.shipping.fullName}
            <br />
            {lastOrder.shipping.street}
            <br />
            {lastOrder.shipping.city}, {lastOrder.shipping.state}{" "}
            {lastOrder.shipping.zip}
            <br />
            {lastOrder.shipping.country}
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl">Total</h2>
          <dl className="mt-3 space-y-1 text-sm">
            <div className="flex justify-between">
              <dt className="text-[var(--ink-muted)]">Subtotal</dt>
              <dd>{formatCents(lastOrder.totals.subtotalCents)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[var(--ink-muted)]">Estimated tax</dt>
              <dd>{formatCents(lastOrder.totals.taxCents)}</dd>
            </div>
            <div className="flex justify-between font-medium">
              <dt>Total</dt>
              <dd>{formatCents(lastOrder.totals.totalCents)}</dd>
            </div>
            <p className="pt-2 text-[var(--ink-muted)]">
              Paid with card ending {lastOrder.cardLast4}
            </p>
          </dl>
        </section>
      </div>

      <Link
        href="/shop/"
        className="mt-8 inline-flex min-h-12 items-center justify-center rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground"
      >
        Continue Shopping
      </Link>
    </div>
  );
}
