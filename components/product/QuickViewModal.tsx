"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/data/products";
import { useMaisonStore } from "@/store/useStore";
import { formatPrice } from "@/lib/format";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/Dialog";
import { Button } from "@/components/ui/Button";

interface QuickViewModalProps {
  product: Product;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function QuickViewModal({
  product,
  open,
  onOpenChange,
}: QuickViewModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>(
    product.sizes.includes("M") ? "M" : product.sizes[0]
  );
  const [selectedColor, setSelectedColor] = useState<string>(
    product.colors[0].name
  );

  const currency = useMaisonStore((s) => s.currency);
  const addToCart = useMaisonStore((s) => s.addToCart);
  const imgRef = useRef<HTMLDivElement>(null);

  const handleAdd = () => {
    const rect = imgRef.current?.getBoundingClientRect();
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
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="grid max-w-3xl grid-cols-1 gap-8 md:grid-cols-12">
        <div
          ref={imgRef}
          className="relative aspect-[3/4] overflow-hidden rounded-[22px] bg-[var(--bg-2)] md:col-span-6"
        >
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 90vw, 420px"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col justify-between md:col-span-6">
          <div>
            <span className="clay-inset inline-block rounded-full px-3 py-1 editorial-label text-[var(--text-muted)]">
              {product.collection} · {product.category}
            </span>
            <DialogTitle className="mt-3 font-display text-3xl font-bold">
              {product.name}
            </DialogTitle>
            <p className="mt-1 font-display text-xl font-bold text-[var(--text)]">
              {formatPrice(product.priceUSD, product.priceINR, currency)}
            </p>
            <DialogDescription className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
              {product.description}
            </DialogDescription>

            {/* Color Selector */}
            <div className="mt-6">
              <p className="editorial-label text-[var(--text-muted)]">
                Shade: <span className="text-[var(--text)]">{selectedColor}</span>
              </p>
              <div className="mt-2.5 flex gap-2.5">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c.name)}
                    aria-label={`Select color ${c.name}`}
                    className={`flex h-7 w-7 items-center justify-center rounded-full border transition-transform cursor-pointer ${
                      selectedColor === c.name
                        ? "scale-110 border-[var(--accent)]"
                        : "border-[var(--border)]"
                    }`}
                  >
                    <span
                      style={{ backgroundColor: c.hex }}
                      className="h-5 w-5 rounded-full"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div className="mt-6">
              <p className="editorial-label text-[var(--text-muted)]">Size</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-11 rounded-full px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.14em] transition-all cursor-pointer ${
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
          </div>

          <div className="mt-8 space-y-3">
            <Button onClick={handleAdd} variant="primary" size="lg" className="w-full">
              Add to Atelier Bag
            </Button>
            <Link
              href={`/product/${product.slug}`}
              onClick={() => onOpenChange(false)}
              className="flex items-center justify-center gap-1.5 py-2 text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
            >
              View Full Piece Details
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
