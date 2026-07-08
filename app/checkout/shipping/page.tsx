"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { CheckoutProgress } from "@/components/checkout/checkout-progress";
import { useCheckoutCartGuard } from "@/components/checkout/checkout-guards";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useStore } from "@/lib/store";
import {
  shippingSchema,
  type ShippingFormValues,
} from "@/lib/validation";

export default function ShippingPage() {
  const router = useRouter();
  const { ready, hasHydrated } = useCheckoutCartGuard();
  const shipping = useStore((s) => s.shipping);
  const setShipping = useStore((s) => s.setShipping);

  const form = useForm<ShippingFormValues>({
    resolver: zodResolver(shippingSchema),
    defaultValues: shipping ?? {
      fullName: "",
      email: "",
      street: "",
      city: "",
      state: "",
      zip: "",
      country: "United States",
    },
    values: shipping ?? undefined,
  });

  if (!hasHydrated) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <p className="text-[var(--ink-muted)]">Loading checkout…</p>
      </div>
    );
  }

  if (!ready) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <p className="text-[var(--ink-muted)]">Redirecting to cart…</p>
      </div>
    );
  }

  function onSubmit(values: ShippingFormValues) {
    setShipping(values);
    router.push("/checkout/payment/");
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <CheckoutProgress current={1} />
      <h1 className="font-display text-4xl">Shipping</h1>
      <p className="mt-2 text-[var(--ink-muted)]">
        Where should we send your collection?
      </p>
      <form
        className="mt-8 space-y-5"
        onSubmit={form.handleSubmit(onSubmit)}
        noValidate
      >
        <Field
          label="Full name"
          error={form.formState.errors.fullName?.message}
        >
          <Input className="min-h-11" {...form.register("fullName")} />
        </Field>
        <Field label="Email" error={form.formState.errors.email?.message}>
          <Input
            type="email"
            className="min-h-11"
            {...form.register("email")}
          />
        </Field>
        <Field
          label="Street address"
          error={form.formState.errors.street?.message}
        >
          <Input className="min-h-11" {...form.register("street")} />
        </Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="City" error={form.formState.errors.city?.message}>
            <Input className="min-h-11" {...form.register("city")} />
          </Field>
          <Field label="State" error={form.formState.errors.state?.message}>
            <Input className="min-h-11" {...form.register("state")} />
          </Field>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="ZIP" error={form.formState.errors.zip?.message}>
            <Input className="min-h-11" {...form.register("zip")} />
          </Field>
          <Field
            label="Country"
            error={form.formState.errors.country?.message}
          >
            <Input className="min-h-11" {...form.register("country")} />
          </Field>
        </div>
        <Button type="submit" className="min-h-12 w-full sm:w-auto">
          Continue to Payment
        </Button>
      </form>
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
