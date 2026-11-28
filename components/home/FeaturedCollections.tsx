"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FEATURED_COLLECTIONS } from "@/data/editorial";

export function FeaturedCollections() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-16 md:px-8 md:py-24">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span className="clay-pill inline-block px-4 py-1.5 editorial-label text-[var(--text-muted)]">
            Curated Chapters
          </span>
          <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight md:text-5xl">
            Featured Collections
          </h2>
        </div>
        <Link href="/shop" className="clay-btn-secondary h-11 px-6">
          View All Editions
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
        {FEATURED_COLLECTIONS.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{
              duration: 0.6,
              delay: idx * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`${item.layoutClass} clay-card group relative overflow-hidden p-3.5 transition-transform duration-300 hover:-translate-y-1.5`}
          >
            <Link
              href={`/shop?category=${encodeURIComponent(item.categoryFilter)}`}
              className="relative block h-full w-full overflow-hidden rounded-[22px]"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, 55vw"
                className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
                <div>
                  <span className="inline-block rounded-full bg-white/90 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-black">
                    {item.season}
                  </span>
                  <h3 className="mt-2.5 font-display text-2xl font-bold text-white md:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-white/80 md:text-sm">
                    {item.subtitle}
                  </p>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-black shadow-lg transition-transform duration-300 group-hover:scale-110">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
