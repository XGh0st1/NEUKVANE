"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { LOOKBOOK_ENTRIES } from "@/data/editorial";

export function LookbookPreview() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="clay-pill inline-block px-4 py-1.5 editorial-label text-[var(--text-muted)]">
              Autumn / Winter Study
            </span>
            <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight md:text-5xl">
              The Nocturne Lookbook
            </h2>
          </div>
          <Link href="/lookbook" className="clay-btn-secondary h-11 px-6">
            Full Lookbook
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {LOOKBOOK_ENTRIES.map((entry, idx) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="clay-card group relative break-inside-avoid overflow-hidden p-3.5 transition-transform duration-300 hover:-translate-y-1"
            >
              <Link href="/lookbook" className="relative block overflow-hidden rounded-[22px]">
                <div
                  className={`relative w-full ${
                    entry.aspect === "tall"
                      ? "aspect-[3/4]"
                      : entry.aspect === "wide"
                      ? "aspect-[4/3]"
                      : "aspect-square"
                  }`}
                >
                  <Image
                    src={entry.image}
                    alt={`${entry.title} — ${entry.caption}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                </div>

                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                  <div>
                    <span className="inline-block rounded-full bg-white/90 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-black">
                      {entry.lookNumber}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-bold text-white">
                      {entry.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-white/80">
                      {entry.caption}
                    </p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-black shadow-md">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
