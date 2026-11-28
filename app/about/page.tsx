import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BRAND_STORY_CHAPTERS } from "@/data/editorial";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Our Story & Atelier",
  description:
    "Inside NEUKVANE Paris: architectural menswear tailoring, heritage mills in Biella and Hawick, and numbered archival editions.",
};

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <div className="clay-card p-6 sm:p-8 md:p-14">
          <span className="clay-inset inline-block rounded-full px-4 py-1.5 editorial-label text-[var(--text-muted)]">
            14 Rue Saint-Honoré · Founded in Paris
          </span>
          <h1 className="mt-5 max-w-4xl font-display text-[28px] font-extrabold leading-[1.06] tracking-tight sm:text-4xl md:text-6xl">
            Discipline, shadow, and the permanence of cut.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-muted)]">
            NEUKVANE was founded on a simple refusal: to never rush a seam,
            never disguise a textile, and never design for a single season.
            Every men&apos;s garment is drafted in Paris and produced in numbered
            batches across heritage family ateliers in Biella, Florence, and
            Hawick.
          </p>
        </div>

        <div className="clay-card mt-8 p-4">
          <div className="relative aspect-[16/9] overflow-hidden rounded-[22px] bg-[var(--bg-2)]">
            <Image
              src="/images/hero-campaign.jpg"
              alt="NEUKVANE Parisian architectural gallery"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Sculpted Clay Spec Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              stat: "42 hrs",
              label: "Hand-Split Seam Construction",
              desc: "Dedicated to every Valmont double-faced cashmere coat before inspection.",
            },
            {
              stat: "680 gsm",
              label: "Inner Mongolian Cashmere",
              desc: "Woven exclusively in Biella using unbleached natural water baths.",
            },
            {
              stat: "150 pcs",
              label: "Maximum Edition Size",
              desc: "Each garment carries a woven archival serial number inside the facing.",
            },
          ].map((item) => (
            <div key={item.label} className="clay-card p-8">
              <p className="font-display text-4xl font-extrabold text-[var(--text)] md:text-5xl">
                {item.stat}
              </p>
              <p className="editorial-label mt-3 text-[var(--text)]">
                {item.label}
              </p>
              <p className="mt-2 text-sm text-[var(--text-muted)]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Chapters */}
        <div className="mt-16 space-y-12">
          {BRAND_STORY_CHAPTERS.map((chap, idx) => (
            <div
              key={chap.index}
              className="clay-card grid grid-cols-1 items-center gap-10 p-6 md:p-8 lg:grid-cols-12"
            >
              <div
                className={`relative aspect-[4/5] overflow-hidden rounded-[22px] bg-[var(--bg-2)] lg:col-span-6 ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={chap.image}
                  alt={chap.caption}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="space-y-5 p-2 lg:col-span-6 lg:p-6">
                <span className="clay-inset inline-block rounded-full px-4 py-1.5 editorial-label text-[var(--text-muted)]">
                  Chapter {chap.index} — {chap.eyebrow}
                </span>
                <h2 className="font-display text-3xl font-extrabold md:text-4xl">
                  {chap.title}
                </h2>
                <p className="max-w-lg text-base leading-relaxed text-[var(--text-muted)]">
                  {chap.body}
                </p>
                <p className="text-xs font-medium text-[var(--text-muted)]">
                  {chap.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="clay-card mt-14 flex flex-col items-center justify-between gap-6 p-8 text-center md:flex-row md:p-12 md:text-left">
          <div>
            <span className="clay-inset inline-block rounded-full px-4 py-1.5 editorial-label text-[var(--text-muted)]">
              Explore the Archive
            </span>
            <p className="mt-3 font-display text-3xl font-extrabold">
              Experience the current Autumn / Winter edition.
            </p>
          </div>
          <Button asChild variant="primary" size="lg">
            <Link href="/shop">
              Enter the Collection
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
