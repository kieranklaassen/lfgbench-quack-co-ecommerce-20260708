"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";

export function useCheckoutCartGuard() {
  const router = useRouter();
  const hasHydrated = useStore((s) => s.hasHydrated);
  const items = useStore((s) => s.items);

  useEffect(() => {
    if (!hasHydrated) return;
    if (items.length === 0) {
      router.replace("/cart/");
    }
  }, [hasHydrated, items.length, router]);

  return { ready: hasHydrated && items.length > 0, hasHydrated };
}

export function useShippingGuard() {
  const router = useRouter();
  const hasHydrated = useStore((s) => s.hasHydrated);
  const shipping = useStore((s) => s.shipping);
  const cart = useCheckoutCartGuard();

  useEffect(() => {
    if (!hasHydrated || !cart.ready) return;
    if (!shipping) {
      router.replace("/checkout/shipping/");
    }
  }, [hasHydrated, cart.ready, shipping, router]);

  return {
    ready: cart.ready && !!shipping,
    hasHydrated,
  };
}
