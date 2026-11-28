"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ShieldCheck, Sparkles, Layers } from "lucide-react";

export function HeroSection() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 pb-12 pt-28 md:px-8 md:pt-32">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Claymorphic Hero Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="clay-card flex flex-col justify-between p-6 sm:p-8 md:p-12 lg:col-span-7"
        >
          <div>
            {/* Floating Pill Badge */}
            <div className="clay-inset inline-flex items-center gap-2 rounded-full px-3.5 py-2 sm:px-4">
              <span className="h-2 w-2 rounded-full bg-[var(--text)]" />
              <span className="editorial-label text-[var(--text)]">
                NEUKVANE · Autumn / Winter Menswear
              </span>
            </div>

            {/* Bold Sculptural Display Headline */}
            <h1
              className="mt-7 font-display font-extrabold leading-[0.95] tracking-[-0.03em] text-[var(--text)] sm:mt-8"
              style={{ fontSize: "clamp(2.15rem, 6vw, 5.2rem)" }}
            >
              Quiet Power.
              <span className="block text-[var(--text-muted)]">
                Sculpted for Men.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-sm leading-relaxed text-[var(--text-muted)] md:text-base">
              Architectural menswear engineered in numbered editions from 680gsm
              Inner Mongolian cashmere, Barathea wool, and full-grain Tuscan
              calfskin.
            </p>

            {/* Tactile Clay Pill CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link href="/shop" className="clay-btn-primary h-13 px-8">
                <span>Explore Collection</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/login" className="clay-btn-secondary h-13 px-8">
                <span>Client Portal</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Bottom 3D Clay Spec Pills */}
          <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { icon: Layers, label: "680gsm Cashmere", sub: "Double-faced weave" },
              { icon: ShieldCheck, label: "Numbered Runs", sub: "150 pieces max" },
              { icon: Sparkles, label: "Paris Atelier", sub: "14 Rue Saint-Honoré" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="clay-card-sm flex items-center gap-3 p-3.5"
                >
                  <div className="clay-inset flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-[var(--text)]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-[var(--text)]">
                      {item.label}
                    </p>
                    <p className="truncate text-[11px] text-[var(--text-muted)]">
                      {item.sub}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Right Claymorphic Visual Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="clay-card relative flex flex-col justify-between p-4 lg:col-span-5"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[24px] bg-[var(--bg-2)] lg:h-full lg:min-h-[580px]">
            <Image
              src="/images/hero-campaign.jpg"
              alt="NEUKVANE Autumn Winter menswear campaign"
              fill
              priority
              quality={92}
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

            {/* Floating Top Tag */}
            <div className="absolute left-4 top-4">
              <span className="clay-pill inline-block px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--text)]">
                Drop 01 · Paris
              </span>
            </div>

            {/* Floating Clay Spotlight Card */}
            <Link
              href="/product/valmont-double-faced-cashmere-overcoat"
              className="clay-card-sm group absolute inset-x-4 bottom-4 flex items-center justify-between gap-4 p-4 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="min-w-0">
                <p className="editorial-label text-[var(--text-muted)]">
                  Signature Piece
                </p>
                <p className="mt-1 truncate font-display text-base font-bold text-[var(--text)]">
                  Valmont Cashmere Overcoat
                </p>
              </div>
              <span className="clay-btn-primary h-10 w-10 shrink-0 p-0">
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
