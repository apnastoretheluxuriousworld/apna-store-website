import { ArrowRight } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { ProductCard } from "@/components/product/product-card";
import { IntentLink } from "@/components/ui/intent-link";
import { SectionHeader } from "@/components/ui/section-header";
import type { StoreProduct } from "@/lib/data/products";

/** A collection as one row of small cards that scrolls sideways, ending in a "View all" card. */
export function CollectionRow({ name, slug, products }: { name: string; slug: string; products: StoreProduct[] }) {
  return (
    <section className="mx-auto max-w-site py-6 lg:px-12 lg:py-10">
      <Reveal className="px-4 lg:px-0">
        <SectionHeader title={name} />
      </Reveal>
      <RevealGroup className="flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 scrollbar-none lg:scroll-px-0 lg:gap-5 lg:px-0">
        {products.map((p) => (
          <RevealItem key={p.id} className="w-36 shrink-0 snap-start sm:w-44 lg:w-56">
            <ProductCard product={p} />
          </RevealItem>
        ))}
        <RevealItem className="w-36 shrink-0 snap-start sm:w-44 lg:w-56">
          <IntentLink
            href={`/shop/${slug}`}
            aria-label={`View all ${name}`}
            className="group relative flex h-full min-h-56 flex-col items-center justify-center gap-4 overflow-hidden rounded-xl border border-gold-500/25 bg-ink-800/70 p-4 text-center transition-colors duration-500 hover:border-gold-500/50 active:opacity-75"
          >
            <span className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(212,175,55,0.14),transparent_65%)]" />
            <span className="relative grid size-14 place-items-center rounded-full border border-gold-500/50 text-gold-300 transition-transform duration-500 ease-luxe group-hover:translate-x-1">
              <ArrowRight className="size-5" strokeWidth={1.25} />
            </span>
            <span className="relative">
              <span className="block text-[0.65rem] uppercase tracking-[0.22em] text-stone">View all</span>
              <span className="mt-1 block font-serif text-lg leading-tight text-ivory">{name}</span>
            </span>
          </IntentLink>
        </RevealItem>
      </RevealGroup>
    </section>
  );
}
