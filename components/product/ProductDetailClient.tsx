"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  Minus,
  Plus,
  Ruler,
  ZoomIn,
  ChevronRight,
  Check,
} from "lucide-react";
import {
  PRODUCTS,
  getProductsByIds,
  type Product,
} from "@/data/products";
import { useMaisonStore } from "@/store/useStore";
import { formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/Button";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/Accordion";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/Dialog";
import { ProductCard } from "./ProductCard";

export function ProductDetailClient({ product }: { product: Product }) {
  const [activeImage, setActiveImage] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [selectedSize, setSelectedSize] = useState<string>(
    product.sizes.includes("M") ? "M" : product.sizes[0]
  );
  const [selectedColor, setSelectedColor] = useState<string>(
    product.colors[0].name
  );
  const [quantity, setQuantity] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const galleryRef = useRef<HTMLDivElement>(null);

  const currency = useMaisonStore((s) => s.currency);
  const wishlist = useMaisonStore((s) => s.wishlist);
  const toggleWishlist = useMaisonStore((s) => s.toggleWishlist);
  const addToCart = useMaisonStore((s) => s.addToCart);

  const isSaved = wishlist.includes(product.id);
  const completeLook = getProductsByIds(product.completeTheLookIds);
  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && !product.completeTheLookIds.includes(p.id)
  ).slice(0, 4);

  const handleAddToCart = () => {
    const rect = galleryRef.current?.getBoundingClientRect();
    addToCart(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        priceUSD: product.priceUSD,
        priceINR: product.priceINR,
        image: product.images[0],
        size: selectedSize,
        color: selectedColor,
      },
      quantity,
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
    setTimeout(() => setJustAdded(false), 1200);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  };

  return (
    <div className="pb-28 md:pb-20">
      <div className="mx-auto max-w-[1440px] px-5 pt-28 md:px-10 md:pt-32">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]"
        >
          <Link href="/" className="hover:text-[var(--text)]">
            NEUKVANE
          </Link>
          <ChevronRight className="h-3 w-3" />
          <Link
            href={`/shop?category=${encodeURIComponent(product.category)}`}
            className="hover:text-[var(--accent)]"
          >
            {product.category}
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-[var(--text)]">{product.name}</span>
        </nav>

        {/* Main 2-Column Showcase */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left: Gallery */}
          <div className="space-y-4 lg:col-span-7">
            <div
              ref={galleryRef}
              onClick={() => setIsZoomed((z) => !z)}
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setIsZoomed(false)}
              data-cursor={isZoomed ? "RESET" : "ZOOM"}
              className="clay-card relative aspect-[3/4] overflow-hidden p-3 cursor-zoom-in"
            >
              <div className="relative h-full w-full overflow-hidden rounded-[22px] bg-[var(--bg-2)]">
                <Image
                  src={product.images[activeImage]}
                  alt={`${product.name} view ${activeImage + 1}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  style={{
                    transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                  }}
                  className={`object-cover transition-transform duration-500 ${
                    isZoomed ? "scale-150 cursor-zoom-out" : "scale-100"
                  }`}
                />
                <span className="clay-pill pointer-events-none absolute right-4 bottom-4 flex items-center gap-1.5 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text)]">
                  <ZoomIn className="h-3.5 w-3.5" />
                  {isZoomed ? "Click to Reset" : "Click to Zoom"}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-3 sm:grid-cols-5">
              {product.images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => {
                    setActiveImage(idx);
                    setIsZoomed(false);
                  }}
                  aria-label={`View image ${idx + 1}`}
                  className={`clay-card-sm relative aspect-[3/4] overflow-hidden p-1.5 transition-all cursor-pointer ${
                    activeImage === idx
                      ? "ring-2 ring-[var(--text)] opacity-100"
                      : "opacity-65 hover:opacity-100"
                  }`}
                >
                  <div className="relative h-full w-full overflow-hidden rounded-[14px]">
                    <Image
                      src={img}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      fill
                      sizes="140px"
                      className="object-cover"
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right: Purchase & Atelier Information */}
          <div className="lg:col-span-5">
            <div className="clay-card p-6 md:p-8 lg:sticky lg:top-28">
              <p className="editorial-label text-[var(--accent)]">
                {product.collection} · {product.category}
              </p>
              <h1 className="mt-3 font-serif text-4xl font-light tracking-tight md:text-5xl">
                {product.name}
              </h1>
              <p className="mt-2 text-sm text-[var(--text-muted)]">
                {product.subtitle}
              </p>

              <p className="mt-5 font-serif text-3xl text-[var(--text)]">
                {formatPrice(product.priceUSD, product.priceINR, currency)}
              </p>

              <div className="hairline-gradient my-6" />

              <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                {product.description}
              </p>

              {/* Color Swatches */}
              <div className="mt-7">
                <p className="editorial-label text-[var(--text-muted)]">
                  Colorway:{" "}
                  <span className="text-[var(--text)]">{selectedColor}</span>
                </p>
                <div className="mt-3 flex gap-3">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setSelectedColor(c.name)}
                      aria-label={`Choose color ${c.name}`}
                      className={`flex h-8 w-8 items-center justify-center rounded-full border transition-all cursor-pointer ${
                        selectedColor === c.name
                          ? "scale-110 border-[var(--accent)]"
                          : "border-[var(--border)] hover:border-[var(--accent)]"
                      }`}
                    >
                      <span
                        style={{ backgroundColor: c.hex }}
                        className="h-5 w-5 rounded-full border border-white/15"
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div className="mt-7">
                <div className="flex items-center justify-between">
                  <p className="editorial-label text-[var(--text-muted)]">
                    Size:{" "}
                    <span className="text-[var(--text)]">{selectedSize}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => setSizeGuideOpen(true)}
                    className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[var(--accent)] hover:underline cursor-pointer"
                  >
                    <Ruler className="h-3.5 w-3.5" />
                    Size Guide
                  </button>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-12 rounded-full px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] transition-all cursor-pointer ${
                        selectedSize === size
                          ? "bg-[var(--accent)] text-[var(--accent-contrast)] shadow-sm"
                          : "clay-inset text-[var(--text)]"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity & CTA */}
              <div className="mt-8 space-y-3">
                {/* Row 1: Stepper + CTA (full width on mobile) */}
                <div className="flex items-stretch gap-3">
                  <div className="clay-inset flex shrink-0 items-center rounded-full p-1">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="flex h-10 w-10 items-center justify-center text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-8 text-center text-xs font-bold">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => setQuantity((q) => q + 1)}
                      className="flex h-10 w-10 items-center justify-center text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <Button
                    onClick={handleAddToCart}
                    variant="primary"
                    size="lg"
                    className="h-12 min-w-0 flex-1"
                  >
                    {justAdded ? (
                      <span className="flex items-center gap-2">
                        <Check className="h-4 w-4" />
                        Added to Bag
                      </span>
                    ) : (
                      "Add to Atelier Bag"
                    )}
                  </Button>
                </div>

                {/* Row 2: Wishlist pill — full width */}
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id, product.name)}
                  aria-label={
                    isSaved ? "Remove from wishlist" : "Save to wishlist"
                  }
                  className="clay-btn-secondary flex h-11 w-full items-center justify-center gap-2 rounded-full text-xs font-bold uppercase tracking-[0.14em] cursor-pointer"
                >
                  <Heart
                    className={`h-4 w-4 ${
                      isSaved
                        ? "fill-[var(--text)] text-[var(--text)]"
                        : "text-[var(--text)]"
                    }`}
                  />
                  {isSaved ? "Saved to Wishlist" : "Save to Wishlist"}
                </button>
              </div>

              <div className="mt-4 flex items-center gap-2 text-xs text-[var(--text-muted)]">
                <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                Complimentary insured worldwide courier & archival dust bag
              </div>

              {/* Accordions */}
              <Accordion
                type="single"
                collapsible
                defaultValue="details"
                className="mt-8 border-t border-[var(--border)]"
              >
                <AccordionItem value="details">
                  <AccordionTrigger>Details & Craftsmanship</AccordionTrigger>
                  <AccordionContent>
                    <ul className="space-y-2">
                      {product.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-2">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="materials">
                  <AccordionTrigger>Materials & Care</AccordionTrigger>
                  <AccordionContent>
                    {product.materialsAndCare}
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="shipping">
                  <AccordionTrigger>Shipping & Returns</AccordionTrigger>
                  <AccordionContent>
                    {product.shippingAndReturns}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </div>

        {/* Complete the Look */}
        {completeLook.length > 0 && (
          <section className="mt-24 border-t border-[var(--border)] pt-16">
            <p className="editorial-label text-[var(--accent)]">
              Atelier Styling
            </p>
            <h2 className="mt-2 font-serif text-3xl font-light md:text-5xl">
              Complete the Look
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {completeLook.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}

        {/* You May Also Like */}
        <section className="mt-24 border-t border-[var(--border)] pt-16">
          <p className="editorial-label text-[var(--accent)]">
            Curated Recommendations
          </p>
          <h2 className="mt-2 font-serif text-3xl font-light md:text-5xl">
            You May Also Like
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </div>

      {/* Mobile Sticky Clay Add-to-Cart Bar */}
      <div className="clay-pill fixed inset-x-3 bottom-3 z-30 flex items-center justify-between gap-3 px-4 py-2.5 backdrop-blur-xl md:hidden">
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-bold leading-tight">
            {product.name}
          </p>
          <p className="text-[11px] font-semibold text-[var(--text-muted)]">
            {formatPrice(product.priceUSD, product.priceINR, currency)} ·{" "}
            {selectedSize}
          </p>
        </div>
        <Button
          onClick={handleAddToCart}
          variant="primary"
          size="sm"
          className="shrink-0"
        >
          {justAdded ? "Added ✓" : "Add to Bag"}
        </Button>
      </div>

      {/* Size Guide Modal */}
      <Dialog open={sizeGuideOpen} onOpenChange={setSizeGuideOpen}>
        <DialogContent className="max-w-2xl">
          <p className="editorial-label text-[var(--accent)]">
            Paris Atelier Fit Guide
          </p>
          <DialogTitle className="mt-2 font-serif text-3xl">
            Garment Sizing & Proportions
          </DialogTitle>
          <DialogDescription className="mt-2 text-sm text-[var(--text-muted)]">
            All NEUKVANE silhouettes are drafted on French tailoring blocks
            with intentional room for layering. Measurements below are in
            centimeters.
          </DialogDescription>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--border)] text-[var(--accent)]">
                  <th className="py-3 pr-4 uppercase tracking-[0.18em]">Size</th>
                  <th className="py-3 px-4 uppercase tracking-[0.18em]">FR / EU</th>
                  <th className="py-3 px-4 uppercase tracking-[0.18em]">Chest (cm)</th>
                  <th className="py-3 px-4 uppercase tracking-[0.18em]">Waist (cm)</th>
                  <th className="py-3 pl-4 uppercase tracking-[0.18em]">Hip (cm)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)] text-[var(--text)]">
                {[
                  ["XS", "34 / 44", "84–88", "66–70", "90–94"],
                  ["S", "36 / 46", "89–93", "71–75", "95–99"],
                  ["M", "38–40 / 48", "94–99", "76–81", "100–105"],
                  ["L", "42 / 50", "100–105", "82–87", "106–111"],
                  ["XL", "44 / 52", "106–112", "88–94", "112–118"],
                ].map((row) => (
                  <tr key={row[0]}>
                    <td className="py-3 pr-4 font-medium">{row[0]}</td>
                    <td className="py-3 px-4 text-[var(--text-muted)]">{row[1]}</td>
                    <td className="py-3 px-4">{row[2]}</td>
                    <td className="py-3 px-4">{row[3]}</td>
                    <td className="py-3 pl-4">{row[4]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
