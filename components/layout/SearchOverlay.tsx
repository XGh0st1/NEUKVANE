"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X, ArrowUpRight } from "lucide-react";
import { useMaisonStore } from "@/store/useStore";
import { PRODUCTS, CATEGORIES } from "@/data/products";
import { formatPrice } from "@/lib/format";

export function SearchOverlay() {
  const isSearchOpen = useMaisonStore((s) => s.isSearchOpen);
  const setSearchOpen = useMaisonStore((s) => s.setSearchOpen);
  const currency = useMaisonStore((s) => s.currency);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSearchOpen(false);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(!isSearchOpen);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isSearchOpen, setSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.collection.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 overflow-y-auto bg-[var(--bg)]/95 backdrop-blur-2xl"
        >
          <div className="mx-auto max-w-5xl px-4 py-10 md:px-6 md:py-16">
            <div className="clay-pill flex items-center justify-between gap-4 px-5 py-3">
              <div className="flex flex-1 items-center gap-3">
                <Search className="h-5 w-5 text-[var(--text)]" />
                <input
                  autoFocus
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search men's coats, cashmere, Barathea tailoring..."
                  aria-label="Search NEUKVANE menswear catalog"
                  className="w-full bg-transparent font-display text-lg font-bold text-[var(--text)] placeholder:text-[var(--text-muted)]/60 focus:outline-none md:text-2xl"
                />
              </div>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="clay-inset flex h-10 w-10 items-center justify-center rounded-full text-[var(--text)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setQuery(cat)}
                  className="clay-pill px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--text-muted)] transition-colors hover:text-[var(--text)] cursor-pointer"
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="mt-10">
              <p className="editorial-label text-[var(--text-muted)]">
                {query.trim()
                  ? `${results.length} Matching Pieces`
                  : "Curated Menswear Highlights"}
              </p>

              {results.length === 0 ? (
                <p className="mt-8 font-display text-2xl font-bold text-[var(--text-muted)]">
                  No pieces matched “{query}”. Try searching for cashmere,
                  tailoring, or leather.
                </p>
              ) : (
                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {results.map((product) => (
                    <Link
                      key={product.id}
                      href={`/product/${product.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="clay-card group space-y-3 p-3.5 transition-transform duration-300 hover:-translate-y-1"
                    >
                      <div className="relative aspect-[3/4] overflow-hidden rounded-[20px] bg-[var(--bg-2)]">
                        <Image
                          src={product.images[0]}
                          alt={product.name}
                          fill
                          sizes="(max-width: 768px) 50vw, 25vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                      <div className="flex items-start justify-between gap-2 px-1">
                        <div>
                          <p className="font-display text-sm font-bold group-hover:opacity-75">
                            {product.name}
                          </p>
                          <p className="mt-0.5 text-xs font-medium text-[var(--text-muted)]">
                            {formatPrice(
                              product.priceUSD,
                              product.priceINR,
                              currency
                            )}
                          </p>
                        </div>
                        <ArrowUpRight className="mt-1 h-4 w-4 text-[var(--text-muted)]" />
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
