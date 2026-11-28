"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, Eye, ShoppingBag, Check } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { Product } from "@/data/products";
import { useMaisonStore } from "@/store/useStore";
import { formatPrice } from "@/lib/format";
import { QuickViewModal } from "./QuickViewModal";

interface ProductCardProps {
  product: Product;
  layout?: "grid" | "list";
  priority?: boolean;
}

export function ProductCard({
  product,
  layout = "grid",
  priority = false,
}: ProductCardProps) {
  const [hovered, setHovered] = useState(false);
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const imgContainerRef = useRef<HTMLDivElement>(null);

  const currency = useMaisonStore((s) => s.currency);
  const wishlist = useMaisonStore((s) => s.wishlist);
  const toggleWishlist = useMaisonStore((s) => s.toggleWishlist);
  const addToCart = useMaisonStore((s) => s.addToCart);
  const isSaved = wishlist.includes(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const rect = imgContainerRef.current?.getBoundingClientRect();
    addToCart(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        priceUSD: product.priceUSD,
        priceINR: product.priceINR,
        image: product.images[0],
        size: product.sizes.includes("M") ? "M" : product.sizes[0],
        color: product.colors[0].name,
      },
      1,
      {
        flyOrigin: rect
          ? {
              left: rect.left,
              top: rect.top,
              width: rect.width,
              height: rect.height,
            }
          : null,
      }
    );

    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1100);
  };

  if (layout === "list") {
    return (
      <>
        <motion.article
          layout
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="clay-card group grid grid-cols-1 gap-6 p-5 sm:grid-cols-12"
        >
          <div
            ref={imgContainerRef}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className="relative aspect-[3/4] overflow-hidden rounded-[22px] bg-[var(--bg-2)] sm:col-span-4 md:col-span-3"
          >
            <Link href={`/product/${product.slug}`} className="block h-full w-full">
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className={`object-cover transition-all duration-700 ${
                  hovered ? "scale-105 opacity-0" : "opacity-100"
                }`}
              />
              <Image
                src={product.images[1]}
                alt={`${product.name} alternate`}
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className={`object-cover transition-all duration-700 ${
                  hovered ? "scale-105 opacity-100" : "opacity-0"
                }`}
              />
            </Link>
          </div>

          <div className="flex flex-col justify-between py-2 sm:col-span-8 md:col-span-9">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="clay-inset inline-block rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    {product.collection} · {product.category}
                  </span>
                  <Link href={`/product/${product.slug}`}>
                    <h3 className="mt-3 font-display text-2xl font-bold tracking-tight transition-opacity group-hover:opacity-70 md:text-3xl">
                      {product.name}
                    </h3>
                  </Link>
                </div>
                <p className="font-display text-2xl font-bold shrink-0">
                  {formatPrice(product.priceUSD, product.priceINR, currency)}
                </p>
              </div>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)]">
                {product.description}
              </p>
              <div className="mt-4 flex items-center gap-2">
                {product.colors.map((c) => (
                  <span
                    key={c.name}
                    title={c.name}
                    style={{ backgroundColor: c.hex }}
                    className="h-4 w-4 rounded-full border-2 border-[var(--surface-elevated)] shadow-sm"
                  />
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleQuickAdd}
                className="clay-btn-primary h-10 px-6 cursor-pointer"
              >
                <AnimatePresence mode="wait">
                  {justAdded ? (
                    <motion.span
                      key="added"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="flex items-center gap-1.5"
                    >
                      <Check className="h-3.5 w-3.5" />
                      Added
                    </motion.span>
                  ) : (
                    <motion.span
                      key="add"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="flex items-center gap-1.5"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      Add to Bag
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
              <button
                type="button"
                onClick={() => setQuickViewOpen(true)}
                className="clay-btn-secondary h-10 px-6 cursor-pointer"
              >
                <Eye className="h-3.5 w-3.5" />
                Quick View
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(product.id, product.name)}
                aria-label={isSaved ? "Remove from wishlist" : "Save"}
                className="clay-pill flex h-10 w-10 cursor-pointer items-center justify-center"
              >
                <Heart
                  className={`h-4 w-4 ${
                    isSaved
                      ? "fill-[var(--text)] text-[var(--text)]"
                      : "text-[var(--text-muted)]"
                  }`}
                />
              </button>
            </div>
          </div>
        </motion.article>
        <QuickViewModal
          product={product}
          open={quickViewOpen}
          onOpenChange={setQuickViewOpen}
        />
      </>
    );
  }

  return (
    <>
      <motion.article
        layout
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="clay-card group flex flex-col p-3.5 transition-transform duration-300 hover:-translate-y-1.5"
      >
        {/* Inset Rounded Image Frame */}
        <div
          ref={imgContainerRef}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="relative aspect-[3/4] overflow-hidden rounded-[22px] bg-[var(--bg-2)]"
        >
          <Link href={`/product/${product.slug}`} className="block h-full w-full">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              priority={priority}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className={`object-cover transition-all duration-700 ease-out ${
                hovered ? "scale-105 opacity-0" : "opacity-100"
              }`}
            />
            <Image
              src={product.images[1]}
              alt={`${product.name} detail`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className={`object-cover transition-all duration-700 ease-out ${
                hovered ? "scale-105 opacity-100" : "opacity-0"
              }`}
            />
          </Link>

          {/* Top Floating Pills */}
          <div className="pointer-events-none absolute inset-x-3 top-3 flex items-start justify-between">
            {product.isNewArrival ? (
              <span className="clay-pill px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--text)]">
                New
              </span>
            ) : (
              <span />
            )}
            <button
              type="button"
              onClick={() => toggleWishlist(product.id, product.name)}
              aria-label={isSaved ? "Remove" : "Save"}
              className="clay-pill pointer-events-auto flex h-9 w-9 cursor-pointer items-center justify-center transition-transform hover:scale-105"
            >
              <Heart
                className={`h-3.5 w-3.5 ${
                  isSaved
                    ? "fill-[var(--text)] text-[var(--text)]"
                    : "text-[var(--text)]"
                }`}
              />
            </button>
          </div>

          {/* Bottom Hover Clay Pill Bar — visible on touch/mobile, hover-revealed on desktop */}
          <div className="absolute inset-x-2.5 bottom-2.5 flex items-center gap-1.5 sm:inset-x-3 sm:bottom-3 sm:gap-2 sm:translate-y-2 sm:opacity-0 sm:transition-all sm:duration-300 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
            <button
              type="button"
              onClick={() => setQuickViewOpen(true)}
              className="clay-pill flex h-9 sm:h-10 flex-1 cursor-pointer items-center justify-center gap-1.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--text)]"
            >
              <Eye className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              Quick View
            </button>
            <button
              type="button"
              onClick={handleQuickAdd}
              aria-label={`Add ${product.name} to bag`}
              className="clay-btn-primary h-9 w-9 sm:h-10 sm:w-10 shrink-0 cursor-pointer p-0"
            >
              <AnimatePresence mode="wait">
                {justAdded ? (
                  <motion.span
                    key="check"
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Check className="h-4 w-4" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="bag"
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Product Details */}
        <div className="px-1.5 pb-1 pt-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <Link
                href={`/product/${product.slug}`}
                className="block truncate font-display text-base font-bold tracking-tight text-[var(--text)] transition-opacity hover:opacity-70"
              >
                {product.name}
              </Link>
              <p className="mt-0.5 truncate text-xs text-[var(--text-muted)]">
                {product.subtitle}
              </p>
            </div>
            <p className="shrink-0 font-display text-sm font-bold text-[var(--text)]">
              {formatPrice(product.priceUSD, product.priceINR, currency)}
            </p>
          </div>

          <div className="mt-3 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              {product.colors.map((c) => (
                <span
                  key={c.name}
                  title={c.name}
                  style={{ backgroundColor: c.hex }}
                  className="h-3 w-3 rounded-full border border-[var(--border-mid)] shadow-xs"
                />
              ))}
            </div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
              {product.category}
            </span>
          </div>
        </div>
      </motion.article>

      <QuickViewModal
        product={product}
        open={quickViewOpen}
        onOpenChange={setQuickViewOpen}
      />
    </>
  );
}
