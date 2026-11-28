"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";

export function NewArrivalsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef({ startX: 0, scrollLeft: 0, moved: false });

  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival);

  const scrollByAmount = (direction: -1 | 1) => {
    if (!trackRef.current) return;
    const step = trackRef.current.clientWidth * 0.72;
    trackRef.current.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const onMouseDown = (e: React.MouseEvent) => {
    if (!trackRef.current) return;
    setIsDragging(true);
    dragState.current = {
      startX: e.pageX - trackRef.current.offsetLeft,
      scrollLeft: trackRef.current.scrollLeft,
      moved: false,
    };
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !trackRef.current) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.4;
    if (Math.abs(walk) > 6) dragState.current.moved = true;
    trackRef.current.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const stopDragging = () => setIsDragging(false);

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="clay-pill inline-block px-4 py-1.5 editorial-label text-[var(--text-muted)]">
              Just Arrived from Paris
            </span>
            <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight md:text-5xl">
              New Arrivals
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollByAmount(-1)}
              aria-label="Scroll previous new arrivals"
              className="clay-pill flex h-11 w-11 cursor-pointer items-center justify-center text-[var(--text)] transition-transform hover:-translate-y-0.5"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount(1)}
              aria-label="Scroll next new arrivals"
              className="clay-pill flex h-11 w-11 cursor-pointer items-center justify-center text-[var(--text)] transition-transform hover:-translate-y-0.5"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link href="/shop?new=true" className="clay-btn-primary h-11 px-6">
              Shop All New
            </Link>
          </div>
        </div>
      </div>

      {/* Draggable Carousel Track */}
      <div
        ref={trackRef}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
        onClickCapture={(e) => {
          if (dragState.current.moved) {
            e.preventDefault();
            e.stopPropagation();
            dragState.current.moved = false;
          }
        }}
        className={`no-scrollbar mt-10 flex gap-6 overflow-x-auto px-4 pb-8 pt-2 md:px-8 ${
          isDragging ? "cursor-grabbing select-none" : "cursor-grab"
        }`}
      >
        {newArrivals.map((product) => (
          <div
            key={product.id}
            className="w-[78vw] shrink-0 sm:w-[44vw] md:w-[30vw] lg:w-[23vw]"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}
