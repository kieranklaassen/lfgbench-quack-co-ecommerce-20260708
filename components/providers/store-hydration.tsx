"use client";

import { useEffect } from "react";
import { useStore } from "@/lib/store";

export function StoreHydration() {
  useEffect(() => {
    let cancelled = false;
    async function hydrate() {
      await Promise.resolve(useStore.persist.rehydrate());
      if (!cancelled) {
        useStore.getState().setHasHydrated(true);
      }
    }
    void hydrate();
    return () => {
      cancelled = true;
    };
  }, []);
  return null;
}
