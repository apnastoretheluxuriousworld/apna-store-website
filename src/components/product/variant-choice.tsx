"use client";

import { createContext, use, useEffect, useState } from "react";
import type { StoreVariant } from "@/lib/data/products";
import { slugify } from "@/lib/validation/category";

/**
 * The variant picked on a product page, shared by the gallery and the buy box.
 * Picking one swaps the photos in place (no page load, like Amazon/Flipkart)
 * and writes `?variant=black-gold` into the address bar, so a shared link
 * opens on that colour.
 */
type VariantChoice = { selected: StoreVariant | null; select: (v: StoreVariant) => void };

const Ctx = createContext<VariantChoice>({ selected: null, select: () => {} });

export const useVariantChoice = () => use(Ctx);

const PARAM = "variant";
export const variantSlug = (v: StoreVariant) => slugify(v.label, 60) || v.id;

/** What's picked before the customer chooses: with colour photos, the first colour in stock (as Amazon does). */
function defaultVariant(variants: StoreVariant[]) {
  if (variants.length === 1) return variants[0];
  const withPhotos = variants.filter((v) => v.image);
  if (!withPhotos.length) return null;
  return withPhotos.find((v) => v.stockLeft === null || v.stockLeft > 0) ?? withPhotos[0];
}

export function VariantChoiceProvider({ variants, children }: { variants: StoreVariant[]; children: React.ReactNode }) {
  const [selected, setSelected] = useState<StoreVariant | null>(() => defaultVariant(variants));

  // A shared link (?variant=…) opens on that variant. Read after hydration: the page HTML is cached for everyone.
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get(PARAM);
    if (!wanted) return;
    const match = variants.find((v) => variantSlug(v) === wanted || v.id === wanted);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from the address bar after hydration
    if (match) setSelected(match);
  }, [variants]);

  function select(v: StoreVariant) {
    setSelected(v);
    const url = new URL(window.location.href);
    url.searchParams.set(PARAM, variantSlug(v));
    window.history.replaceState(null, "", url);
  }

  return <Ctx value={{ selected, select }}>{children}</Ctx>;
}
