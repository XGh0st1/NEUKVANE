"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  SlidersHorizontal,
  LayoutGrid,
  List,
  X,
  RotateCcw,
} from "lucide-react";
import {
  CATEGORIES,
  ALL_SIZES,
  PRODUCTS,
  type ProductCategory,
} from "@/data/products";
import { useMaisonStore } from "@/store/useStore";
import { formatPrice } from "@/lib/format";
import { ProductCard } from "@/components/product/ProductCard";
import { Skeleton } from "@/components/ui/Skeleton";
import { Button } from "@/components/ui/Button";

type SortOption = "featured" | "newest" | "price-asc" | "price-desc";

const COLOR_FILTERS = [
  { name: "Obsidian", hex: "#111113" },
  { name: "Warm Ivory", hex: "#EAE2D3" },
  { name: "Charcoal", hex: "#2A2A2D" },
  { name: "Bordeaux", hex: "#6B1E2E" },
  { name: "Espresso", hex: "#2A1F1B" },
  { name: "Limestone", hex: "#B9AF9F" },
  { name: "Midnight", hex: "#0E1017" },
];

export function ShopClient() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") as ProductCategory | null;
  const initialCollection = searchParams.get("collection");
  const initialNew = searchParams.get("new") === "true";
  const initialWishlist = searchParams.get("wishlist") === "true";

  const [selectedCategory, setSelectedCategory] = useState<string>(
    initialCategory || "All"
  );
  const [selectedCollection, setSelectedCollection] = useState<string>(
    initialCollection || "All"
  );
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [maxPriceINR, setMaxPriceINR] = useState<number>(2000);
  const [onlyNew, setOnlyNew] = useState<boolean>(initialNew);
  const [onlyWishlist, setOnlyWishlist] = useState<boolean>(initialWishlist);
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const currency = useMaisonStore((s) => s.currency);
  const wishlist = useMaisonStore((s) => s.wishlist);

  useEffect(() => {
    setSelectedCategory(initialCategory || "All");
    setSelectedCollection(initialCollection || "All");
    setOnlyNew(initialNew);
    setOnlyWishlist(initialWishlist);
  }, [initialCategory, initialCollection, initialNew, initialWishlist]);

  const triggerFilterTransition = (fn: () => void) => {
    setIsTransitioning(true);
    fn();
    setTimeout(() => setIsTransitioning(false), 180);
  };

  const toggleSize = (size: string) => {
    triggerFilterTransition(() => {
      setSelectedSizes((prev) =>
        prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
      );
    });
  };

  const toggleColor = (color: string) => {
    triggerFilterTransition(() => {
      setSelectedColors((prev) =>
        prev.includes(color)
          ? prev.filter((c) => c !== color)
          : [...prev, color]
      );
    });
  };

  const resetFilters = () => {
    triggerFilterTransition(() => {
      setSelectedCategory("All");
      setSelectedCollection("All");
      setSelectedSizes([]);
      setSelectedColors([]);
      setMaxPriceINR(2000);
      setOnlyNew(false);
      setOnlyWishlist(false);
      setSortBy("featured");
    });
  };

  const filteredProducts = useMemo(() => {
    const result = PRODUCTS.filter((p) => {
      if (selectedCategory !== "All" && p.category !== selectedCategory)
        return false;
      if (selectedCollection !== "All" && p.collection !== selectedCollection)
        return false;
      if (onlyNew && !p.isNewArrival) return false;
      if (onlyWishlist && !wishlist.includes(p.id)) return false;
      if (p.priceINR > maxPriceINR) return false;
      if (
        selectedSizes.length > 0 &&
        !selectedSizes.some((s) => p.sizes.includes(s))
      ) {
        return false;
      }
      if (
        selectedColors.length > 0 &&
        !selectedColors.some((c) =>
          p.colors.some((pc) => pc.name.toLowerCase().includes(c.toLowerCase()))
        )
      ) {
        return false;
      }
      return true;
    });

    const sorted = [...result];
    if (sortBy === "price-asc") {
      sorted.sort((a, b) => a.priceINR - b.priceINR);
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => b.priceINR - a.priceINR);
    } else if (sortBy === "newest") {
      sorted.sort(
        (a, b) => Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival))
      );
    } else {
      sorted.sort(
        (a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured))
      );
    }
    return sorted;
  }, [
    selectedCategory,
    selectedCollection,
    onlyNew,
    onlyWishlist,
    wishlist,
    maxPriceINR,
    selectedSizes,
    selectedColors,
    sortBy,
  ]);

  const displayPrice = formatPrice(Math.round(maxPriceINR / 83.5), maxPriceINR, currency);

  const FilterPanel = () => (
    <div className="space-y-7">
      <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
        <span className="editorial-label text-[var(--text)]">Filters</span>
        <button
          type="button"
          onClick={resetFilters}
          className="clay-pill inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </button>
      </div>

      {/* Category */}
      <div className="space-y-3">
        <p className="editorial-label text-[var(--text)]">Category</p>
        <div className="flex flex-col gap-1.5">
          {["All", ...CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() =>
                triggerFilterTransition(() => setSelectedCategory(cat))
              }
              className={`flex items-center justify-between rounded-2xl px-3.5 py-2 text-left text-sm transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[var(--accent)] text-[var(--accent-contrast)] font-semibold shadow-sm"
                  : "text-[var(--text-muted)] hover:bg-[var(--bg-2)] hover:text-[var(--text)]"
              }`}
            >
              <span>{cat}</span>
              <span className="text-[11px] opacity-70">
                {cat === "All"
                  ? PRODUCTS.length
                  : PRODUCTS.filter((p) => p.category === cat).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Capsule */}
      <div className="space-y-3 border-t border-[var(--border)] pt-6">
        <p className="editorial-label text-[var(--text)]">Capsule</p>
        <div className="flex flex-wrap gap-2">
          {["All", "Nocturne", "Atelier 01", "Essentialité"].map((cap) => (
            <button
              key={cap}
              type="button"
              onClick={() =>
                triggerFilterTransition(() => setSelectedCollection(cap))
              }
              className={`rounded-full px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] transition-all cursor-pointer ${
                selectedCollection === cap
                  ? "bg-[var(--accent)] text-[var(--accent-contrast)] shadow-sm"
                  : "clay-inset text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              {cap}
            </button>
          ))}
        </div>
      </div>

      {/* Size */}
      <div className="space-y-3 border-t border-[var(--border)] pt-6">
        <p className="editorial-label text-[var(--text)]">Size</p>
        <div className="flex flex-wrap gap-2">
          {ALL_SIZES.map((size) => {
            const active = selectedSizes.includes(size);
            return (
              <button
                key={size}
                type="button"
                onClick={() => toggleSize(size)}
                className={`min-w-10 rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] transition-all cursor-pointer ${
                  active
                    ? "bg-[var(--accent)] text-[var(--accent-contrast)] shadow-sm"
                    : "clay-inset text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      {/* Color */}
      <div className="space-y-3 border-t border-[var(--border)] pt-6">
        <p className="editorial-label text-[var(--text)]">Palette</p>
        <div className="flex flex-wrap gap-2">
          {COLOR_FILTERS.map((c) => {
            const active = selectedColors.includes(c.name);
            return (
              <button
                key={c.name}
                type="button"
                onClick={() => toggleColor(c.name)}
                title={c.name}
                aria-label={`Filter by ${c.name}`}
                className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] transition-all cursor-pointer ${
                  active
                    ? "bg-[var(--accent)] text-[var(--accent-contrast)] shadow-sm"
                    : "clay-inset text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                <span
                  style={{ backgroundColor: c.hex }}
                  className="h-3 w-3 rounded-full border border-white/25"
                />
                {c.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Ceiling */}
      <div className="space-y-3 border-t border-[var(--border)] pt-6">
        <div className="flex items-center justify-between">
          <p className="editorial-label text-[var(--text)]">Max Price</p>
          <span className="text-xs font-bold text-[var(--text)]">
            {displayPrice}
          </span>
        </div>
        <input
          type="range"
          min={99}
          max={2000}
          step={50}
          value={maxPriceINR}
          aria-label="Maximum price filter"
          onChange={(e) => setMaxPriceINR(Number(e.target.value))}
          className="w-full accent-[var(--text)] cursor-pointer"
        />
      </div>

      {/* Toggles */}
      <div className="space-y-3 border-t border-[var(--border)] pt-6">
        <label className="clay-inset flex items-center justify-between rounded-2xl px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)] cursor-pointer">
          <span>New Arrivals Only</span>
          <input
            type="checkbox"
            checked={onlyNew}
            onChange={(e) =>
              triggerFilterTransition(() => setOnlyNew(e.target.checked))
            }
            className="h-4 w-4 accent-[var(--text)]"
          />
        </label>
        <label className="clay-inset flex items-center justify-between rounded-2xl px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)] cursor-pointer">
          <span>Saved Wishlist ({wishlist.length})</span>
          <input
            type="checkbox"
            checked={onlyWishlist}
            onChange={(e) =>
              triggerFilterTransition(() => setOnlyWishlist(e.target.checked))
            }
            className="h-4 w-4 accent-[var(--text)]"
          />
        </label>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-[1440px] px-4 pt-32 pb-24 md:px-8">
      {/* Header Clay Card */}
      <div className="clay-card p-8 md:p-10">
        <span className="clay-inset inline-block rounded-full px-4 py-1.5 editorial-label text-[var(--text-muted)]">
          Ready-to-Wear Menswear Archive
        </span>
        <div className="mt-4 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h1 className="font-display text-4xl font-extrabold tracking-tight md:text-6xl">
            {onlyWishlist
              ? "Saved Pieces"
              : selectedCategory === "All"
              ? "The Collection"
              : selectedCategory}
          </h1>
          <p className="max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
            Numbered silhouettes crafted in Paris, Biella, and Florence. Every
            piece ships in a breathable archival garment cover.
          </p>
        </div>
      </div>

      {/* Clay Toolbar */}
      <div className="clay-card-sm mt-6 flex flex-wrap items-center justify-between gap-4 px-5 py-4">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="clay-pill inline-flex items-center gap-2 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--text)] lg:hidden cursor-pointer"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Filters
          </button>
          <p className="editorial-label text-[var(--text-muted)]">
            {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "Piece" : "Pieces"}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <select
            aria-label="Sort products"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="clay-inset rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--text)] focus:outline-none cursor-pointer"
          >
            <option value="featured">Sort: Featured</option>
            <option value="newest">Sort: New Arrivals</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>

          <div className="clay-inset hidden items-center rounded-full p-1 sm:flex">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-label="Grid view"
              className={`flex h-8 w-9 items-center justify-center rounded-full transition-all cursor-pointer ${
                viewMode === "grid"
                  ? "bg-[var(--accent)] text-[var(--accent-contrast)] shadow-sm"
                  : "text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              aria-label="List view"
              className={`flex h-8 w-9 items-center justify-center rounded-full transition-all cursor-pointer ${
                viewMode === "list"
                  ? "bg-[var(--accent)] text-[var(--accent-contrast)] shadow-sm"
                  : "text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              <List className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Sticky Desktop Clay Sidebar */}
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="clay-card sticky top-28 p-6">
            <FilterPanel />
          </div>
        </aside>

        {/* Product Grid / List */}
        <div className="lg:col-span-9">
          {isTransitioning ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="clay-card space-y-3 p-4">
                  <Skeleton className="aspect-[3/4] w-full rounded-[22px]" />
                  <Skeleton className="h-5 w-2/3 rounded-full" />
                  <Skeleton className="h-4 w-1/3 rounded-full" />
                </div>
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="clay-card flex flex-col items-center justify-center px-6 py-24 text-center">
              <p className="font-display text-3xl font-bold">
                No pieces match your current selection
              </p>
              <p className="mt-2 max-w-md text-sm text-[var(--text-muted)]">
                Adjust your palette, size, or price ceiling to reveal the full
                NEUKVANE archive.
              </p>
              <Button onClick={resetFilters} variant="outline" className="mt-6">
                Reset All Filters
              </Button>
            </div>
          ) : viewMode === "list" ? (
            <div className="space-y-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  layout="list"
                />
              ))}
            </div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3"
            >
              {filteredProducts.map((product, idx) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  layout="grid"
                  priority={idx < 3}
                />
              ))}
            </motion.div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-3 left-3 z-50 w-[calc(100%-1.5rem)] max-w-sm overflow-y-auto rounded-[32px] bg-[var(--surface)] p-6 shadow-2xl border border-[var(--border)] lg:hidden"
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="font-display text-2xl font-bold">Refine Selection</span>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                  className="clay-pill flex h-10 w-10 items-center justify-center cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <FilterPanel />
              <div className="mt-8">
                <Button
                  onClick={() => setMobileFiltersOpen(false)}
                  variant="primary"
                  size="lg"
                  className="w-full"
                >
                  Show {filteredProducts.length} Pieces
                </Button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
