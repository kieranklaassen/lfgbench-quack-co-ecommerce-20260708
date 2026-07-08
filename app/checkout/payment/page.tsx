"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { OrderSummary } from "@/components/cart/cart-client";
import { CheckoutProgress } from "@/components/checkout/checkout-progress";
import { useShippingGuard } from "@/components/checkout/checkout-guards";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useStore } from "@/lib/store";
import {
  paymentSchema,
  type PaymentFormValues,
} from "@/lib/validation";

export default function PaymentPage() {
  const router = useRouter();
  const { ready, hasHydrated } = useShippingGuard();
  const items = useStore((s) => s.items);
  const shipping = useStore((s) => s.shipping);
  const billing = useStore((s) => s.billing);
  const setBilling = useStore((s) => s.setBilling);
  const placeOrder = useStore((s) => s.placeOrder);
  const [submitting, setSubmitting] = useState(false);
  const inFlight = useRef(false);

  const form = useForm<PaymentFormValues>({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      cardName: "",
      cardNumber: "",
      expiry: "",
      cvv: "",
      sameAsShipping: true,
      billingFullName: "",
      billingStreet: "",
      billingCity: "",
      billingState: "",
      billingZip: "",
      billingCountry: "United States",
    },
  });

  useEffect(() => {
    if (!hasHydrated) return;
    form.reset({
      cardName: "",
      cardNumber: "",
      expiry: "",
      cvv: "",
      sameAsShipping: billing.sameAsShipping,
      billingFullName: billing.fullName,
      billingStreet: billing.street,
      billingCity: billing.city,
      billingState: billing.state,
      billingZip: billing.zip,
      billingCountry: billing.country || "United States",
    });
  }, [hasHydrated]); // eslint-disable-line react-hooks/exhaustive-deps

  const sameAsShipping = form.watch("sameAsShipping");

  if (!hasHydrated) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16">
        <p className="text-[var(--ink-muted)]">Loading checkout…</p>
      </div>
    );
  }

  if (!ready) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16">
        <p className="text-[var(--ink-muted)]">Preparing payment…</p>
      </div>
    );
  }

  async function onSubmit(values: PaymentFormValues) {
    if (inFlight.current || !shipping) return;
    inFlight.current = true;
    setSubmitting(true);

    const mergedBilling = values.sameAsShipping
      ? {
          sameAsShipping: true,
          fullName: shipping.fullName,
          street: shipping.street,
          city: shipping.city,
          state: shipping.state,
          zip: shipping.zip,
          country: shipping.country,
        }
      : {
          sameAsShipping: false,
          fullName: values.billingFullName?.trim() ?? "",
          street: values.billingStreet?.trim() ?? "",
          city: values.billingCity?.trim() ?? "",
          state: values.billingState?.trim() ?? "",
          zip: values.billingZip?.trim() ?? "",
          country: values.billingCountry?.trim() ?? "",
        };

    setBilling(mergedBilling);

    const digits = values.cardNumber.replace(/\s+/g, "");
    const last4 = digits.slice(-4);

    await new Promise((r) => setTimeout(r, 450));
    const order = placeOrder(last4);
    if (!order) {
      inFlight.current = false;
      setSubmitting(false);
      router.replace("/cart/");
      return;
    }
    try {
      await router.push("/checkout/confirmation/");
    } catch {
      inFlight.current = false;
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <CheckoutProgress current={2} />
      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <h1 className="font-display text-4xl">Payment</h1>
          <p className="mt-2 text-[var(--ink-muted)]">
            Mock checkout — no real charges. Card details stay in memory only.
          </p>
          <form
            className="mt-8 space-y-5"
            onSubmit={form.handleSubmit(onSubmit)}
            noValidate
          >
            <Field
              label="Name on card"
              error={form.formState.errors.cardName?.message}
            >
              <Input className="min-h-11" {...form.register("cardName")} />
            </Field>
            <Field
              label="Card number"
              error={form.formState.errors.cardNumber?.message}
            >
              <Input
                className="min-h-11"
                inputMode="numeric"
                autoComplete="cc-number"
                placeholder="4242 4242 4242 4242"
                {...form.register("cardNumber")}
              />
            </Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                label="Expiry (MM/YY)"
                error={form.formState.errors.expiry?.message}
              >
                <Input
                  className="min-h-11"
                  placeholder="12/28"
                  {...form.register("expiry")}
                />
              </Field>
              <Field label="CVV" error={form.formState.errors.cvv?.message}>
                <Input
                  className="min-h-11"
                  inputMode="numeric"
                  autoComplete="cc-csc"
                  {...form.register("cvv")}
                />
              </Field>
            </div>

            <label className="flex min-h-11 items-center gap-3 text-sm">
              <Checkbox
                checked={sameAsShipping}
                onCheckedChange={(checked) =>
                  form.setValue("sameAsShipping", checked === true)
                }
              />
              Billing address same as shipping
            </label>

            {!sameAsShipping ? (
              <div className="space-y-5 border border-[var(--line)] p-4">
                <Field
                  label="Billing name"
                  error={form.formState.errors.billingFullName?.message}
                >
                  <Input
                    className="min-h-11"
                    {...form.register("billingFullName")}
                  />
                </Field>
                <Field
                  label="Billing street"
                  error={form.formState.errors.billingStreet?.message}
                >
                  <Input
                    className="min-h-11"
                    {...form.register("billingStreet")}
                  />
                </Field>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field
                    label="City"
                    error={form.formState.errors.billingCity?.message}
                  >
                    <Input
                      className="min-h-11"
                      {...form.register("billingCity")}
                    />
                  </Field>
                  <Field
                    label="State"
                    error={form.formState.errors.billingState?.message}
                  >
                    <Input
                      className="min-h-11"
                      {...form.register("billingState")}
                    />
                  </Field>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field
                    label="ZIP"
                    error={form.formState.errors.billingZip?.message}
                  >
                    <Input
                      className="min-h-11"
                      {...form.register("billingZip")}
                    />
                  </Field>
                  <Field
                    label="Country"
                    error={form.formState.errors.billingCountry?.message}
                  >
                    <Input
                      className="min-h-11"
                      {...form.register("billingCountry")}
                    />
                  </Field>
                </div>
              </div>
            ) : null}

            <Button
              type="submit"
              className="min-h-12 w-full sm:w-auto"
              disabled={submitting}
            >
              {submitting ? "Placing order…" : "Place Order"}
            </Button>
          </form>
        </div>
        <div className="lg:sticky lg:top-24 lg:self-start">
          <OrderSummary items={items} />
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <Label className="mb-2 block">{label}</Label>
      {children}
      {error ? (
        <p className="mt-1.5 text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
