import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LOOKBOOK_ENTRIES } from "@/data/editorial";
import { PRODUCTS } from "@/data/products";

export const metadata: Metadata = {
  title: "Lookbook — Nocturne",
  description:
    "Editorial menswear silhouettes from the NEUKVANE Autumn / Winter Lookbook photographed in Paris.",
};

export default function LookbookPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 pt-32 pb-24 md:px-8">
      <div className="clay-card p-8 md:p-12">
        <span className="clay-inset inline-block rounded-full px-4 py-1.5 editorial-label text-[var(--text-muted)]">
          Autumn / Winter Archive
        </span>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight md:text-6xl">
          Nocturne Lookbook
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--text-muted)]">
          Photographed on limestone and shadow inside Galerie Vendôme. Select
          any garment beneath a look to examine its construction.
        </p>
      </div>

      <div className="mt-10 space-y-12">
        {LOOKBOOK_ENTRIES.map((entry, idx) => {
          const linkedProducts = PRODUCTS.filter((p) =>
            entry.productSlugs.includes(p.slug)
          );

          return (
            <article
              key={entry.id}
              className="clay-card grid grid-cols-1 items-center gap-8 p-5 md:p-8 lg:grid-cols-12"
            >
              <div
                className={`relative aspect-[3/4] overflow-hidden rounded-[22px] bg-[var(--bg-2)] lg:col-span-7 ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={entry.image}
                  alt={entry.title}
                  fill
                  priority={idx === 0}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>

              <div className="space-y-6 p-2 lg:col-span-5 lg:p-4">
                <span className="clay-inset inline-block rounded-full px-4 py-1.5 editorial-label text-[var(--text-muted)]">
                  {entry.lookNumber}
                </span>
                <h2 className="font-display text-3xl font-extrabold md:text-4xl">
                  {entry.title}
                </h2>
                <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                  {entry.caption}
                </p>

                <div className="space-y-3 border-t border-[var(--border)] pt-6">
                  <p className="editorial-label text-[var(--text-muted)]">
                    Featured in this Look
                  </p>
                  {linkedProducts.map((prod) => (
                    <Link
                      key={prod.id}
                      href={`/product/${prod.slug}`}
                      className="clay-card-sm group flex items-center justify-between px-5 py-4 transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <div>
                        <p className="font-display text-base font-bold group-hover:opacity-75">
                          {prod.name}
                        </p>
                        <p className="text-xs text-[var(--text-muted)]">
                          {prod.category}
                        </p>
                      </div>
                      <span className="clay-pill flex h-9 w-9 items-center justify-center text-[var(--text)]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
