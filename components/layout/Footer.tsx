"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CATEGORIES } from "@/data/products";
import { useMaisonStore } from "@/store/useStore";

const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Pinterest", href: "https://pinterest.com" },
  { label: "Lookbook", href: "/lookbook" },
];

export function Footer() {
  const theme = useMaisonStore((s) => s.theme);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const isLight = !mounted || theme === "light";

  return (
    <footer className="mx-auto max-w-[1440px] px-4 pb-10 pt-12 md:px-8">
      <div className="clay-card p-6 sm:p-8 md:p-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Block */}
          <div className="space-y-5 md:col-span-4">
            <Image
              src="/logo.svg"
              alt="NEUKVANE"
              width={150}
              height={50}
              className="h-10 w-auto"
              style={{ filter: isLight ? "invert(1)" : "none" }}
            />
            <p className="max-w-xs text-sm leading-relaxed text-[var(--text-muted)]">
              Sculpted menswear in numbered editions — engineered from Inner
              Mongolian cashmere, Barathea wool, and Tuscan calfskin.
            </p>
            <div className="clay-inset inline-block rounded-2xl px-4 py-3 text-xs text-[var(--text-muted)]">
              14 Rue Saint-Honoré, 75001 Paris · concierge@neukvane.atelier
            </div>
          </div>

          {/* Categories */}
          <div className="space-y-4 md:col-span-2">
            <p className="editorial-label text-[var(--text)]">Menswear</p>
            <ul className="space-y-2.5 text-sm font-medium text-[var(--text-muted)]">
              <li>
                <Link href="/shop" className="transition-colors hover:text-[var(--text)]">
                  All Menswear
                </Link>
              </li>
              {CATEGORIES.map((cat) => (
                <li key={cat}>
                  <Link
                    href={`/shop?category=${encodeURIComponent(cat)}`}
                    className="transition-colors hover:text-[var(--text)]"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Client Services */}
          <div className="space-y-4 md:col-span-3">
            <p className="editorial-label text-[var(--text)]">Client Services</p>
            <ul className="space-y-2.5 text-sm font-medium text-[var(--text-muted)]">
              {[
                { label: "Client Login & Catalog", href: "/login" },
                { label: "Our Story & Atelier", href: "/about" },
                { label: "Lookbook", href: "/lookbook" },
                { label: "Private Appointments", href: "/contact" },
                { label: "Checkout Preview", href: "/checkout" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-[var(--text)]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Salons & Social */}
          <div className="space-y-4 md:col-span-3">
            <p className="editorial-label text-[var(--text)]">Salons</p>
            <ul className="space-y-2.5 text-sm font-medium text-[var(--text-muted)]">
              <li>Paris — 14 Rue Saint-Honoré</li>
              <li>Mumbai — Kala Ghoda</li>
              <li>New York — Mercer Street</li>
            </ul>
            <div className="flex flex-wrap gap-2 pt-2">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="clay-pill px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text)] transition-transform hover:-translate-y-0.5"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Sculpted Wordmark */}
        <div className="hairline-gradient my-12" />
        <div className="overflow-hidden py-1 text-center select-none">
          <p
            className="font-display font-extrabold leading-[0.88] tracking-[0.12em] text-[var(--text)] opacity-10 md:tracking-[0.18em]"
            style={{ fontSize: "clamp(1.7rem, 10.5vw, 9.5rem)" }}
          >
            NEUKVANE
          </p>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-[var(--border)] pt-6 sm:flex-row">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
            © {new Date().getFullYear()} NEUKVANE Menswear.
          </p>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
            Crafted in limited archival editions
          </p>
        </div>
      </div>
    </footer>
  );
}
