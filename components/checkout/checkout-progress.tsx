"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

const steps = [
  { id: 1, label: "Shipping", href: "/checkout/shipping/" },
  { id: 2, label: "Payment", href: "/checkout/payment/" },
  { id: 3, label: "Confirmation", href: "/checkout/confirmation/" },
] as const;

export function CheckoutProgress({ current }: { current: 1 | 2 | 3 }) {
  return (
    <nav aria-label="Checkout progress" className="mb-10">
      <ol className="flex flex-wrap items-center gap-2 sm:gap-4">
        {steps.map((step, index) => {
          const done = step.id < current;
          const active = step.id === current;
          return (
            <li key={step.id} className="flex items-center gap-2 sm:gap-4">
              {index > 0 ? (
                <span className="hidden h-px w-8 bg-[var(--line)] sm:block" />
              ) : null}
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-full text-xs font-medium",
                    active || done
                      ? "bg-[var(--ink)] text-[var(--background)]"
                      : "border border-[var(--line)] text-[var(--ink-muted)]",
                  )}
                >
                  {step.id}
                </span>
                {done && step.id < 3 ? (
                  <Link
                    href={step.href}
                    className="text-sm text-[var(--ink)] underline-offset-4 hover:underline"
                  >
                    {step.label}
                  </Link>
                ) : (
                  <span
                    className={cn(
                      "text-sm",
                      active ? "text-[var(--ink)]" : "text-[var(--ink-muted)]",
                    )}
                  >
                    {step.label}
                    {active ? ` · ${step.id} of 3` : ""}
                  </span>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
