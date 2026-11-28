"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  ShoppingBag,
  Heart,
  Sun,
  Moon,
  Menu,
  X,
  User,
  ChevronDown,
  ArrowUpRight,
} from "lucide-react";
import { useMaisonStore } from "@/store/useStore";
import { CATEGORIES } from "@/data/products";

const NAV_LINKS = [
  { label: "Collections", href: "/shop", hasMega: true },
  { label: "Lookbook", href: "/lookbook", hasMega: false },
  { label: "Story", href: "/about", hasMega: false },
  { label: "Portal", href: "/login", hasMega: false },
];

export function Navbar() {
  const pathname = usePathname();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const cart = useMaisonStore((s) => s.cart);
  const wishlist = useMaisonStore((s) => s.wishlist);
  const user = useMaisonStore((s) => s.user);
  const currency = useMaisonStore((s) => s.currency);
  const theme = useMaisonStore((s) => s.theme);
  const setCurrency = useMaisonStore((s) => s.setCurrency);
  const toggleTheme = useMaisonStore((s) => s.toggleTheme);
  const setCartOpen = useMaisonStore((s) => s.setCartOpen);
  const setSearchOpen = useMaisonStore((s) => s.setSearchOpen);
  const cartBounceKey = useMaisonStore((s) => s.cartBounceKey);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  const totalItems = mounted ? cart.reduce((a, i) => a + i.quantity, 0) : 0;
  const wishlistCount = mounted ? wishlist.length : 0;
  const firstName = mounted && user ? user.name.split(" ")[0] : null;
  const isLight = !mounted || theme === "light";

  return (
    <>
      <header
        onMouseLeave={() => setMegaOpen(false)}
        className="fixed inset-x-0 top-0 z-40 px-4 pt-4 md:px-8"
      >
        {/* Floating Claymorphic Capsule */}
        <div className="clay-pill mx-auto flex h-[62px] max-w-[1400px] items-center justify-between px-3.5 backdrop-blur-xl sm:h-[68px] md:px-7">
          {/* Logo */}
          <Link
            href="/"
            aria-label="NEUKVANE Home"
            className="flex shrink-0 items-center"
          >
            <Image
              src="/logo.svg"
              alt="NEUKVANE"
              width={140}
              height={46}
              priority
              className="h-7 w-auto transition-all duration-300 sm:h-9"
              style={{
                filter: isLight ? "invert(1)" : "none",
              }}
            />
          </Link>

          {/* Center Pill Navigation */}
          <nav
            aria-label="Primary navigation"
            className="clay-inset hidden items-center gap-1 rounded-full p-1.5 lg:flex"
          >
            {NAV_LINKS.map((item) => {
              const active =
                pathname === item.href ||
                (item.href === "/shop" && pathname.startsWith("/product"));
              return (
                <div
                  key={item.href}
                  onMouseEnter={() => setMegaOpen(item.hasMega)}
                  className="relative"
                >
                  <Link
                    href={item.href}
                    className={`relative z-10 flex items-center gap-1 rounded-full px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors duration-200 ${
                      active
                        ? "text-[var(--accent-contrast)]"
                        : "text-[var(--text-muted)] hover:text-[var(--text)]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="clay-nav-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-full bg-[var(--accent)] shadow-[var(--clay-pill-dark)]"
                      />
                    )}
                    {item.label}
                    {item.hasMega && (
                      <ChevronDown className="h-3 w-3 opacity-65" />
                    )}
                  </Link>
                </div>
              );
            })}
          </nav>

          {/* Right Clay Utilities */}
          <div className="flex items-center gap-1.5 text-[var(--text)] sm:gap-2">
            {/* Currency */}
            <div className="clay-inset hidden items-center gap-0.5 rounded-full p-1 text-[10px] font-bold tracking-[0.12em] sm:flex">
              {(["USD", "INR"] as const).map((curr) => (
                <button
                  key={curr}
                  type="button"
                  onClick={() => setCurrency(curr)}
                  aria-label={`Switch currency to ${curr}`}
                  className={`cursor-pointer rounded-full px-2.5 py-1 transition-all ${
                    mounted && currency === curr
                      ? "bg-[var(--accent)] text-[var(--accent-contrast)] shadow-sm"
                      : "text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {curr}
                </button>
              ))}
            </div>

            {/* Theme toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="clay-pill flex h-9 w-9 cursor-pointer items-center justify-center transition-transform hover:-translate-y-0.5 sm:h-10 sm:w-10"
            >
              {isLight ? (
                <Moon className="h-4 w-4 stroke-[1.75]" />
              ) : (
                <Sun className="h-4 w-4 stroke-[1.75]" />
              )}
            </button>

            {/* Search */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="clay-pill flex h-9 w-9 cursor-pointer items-center justify-center transition-transform hover:-translate-y-0.5 sm:h-10 sm:w-10"
            >
              <Search className="h-4 w-4 stroke-[1.75]" />
            </button>

            {/* Account */}
            <Link
              href="/login"
              aria-label="Client portal"
              className="clay-pill hidden h-10 items-center gap-1.5 px-3.5 text-[10px] font-bold uppercase tracking-[0.14em] transition-transform hover:-translate-y-0.5 sm:flex"
            >
              <User className="h-3.5 w-3.5 stroke-[1.8]" />
              {firstName && <span className="hidden xl:inline">{firstName}</span>}
            </Link>

            {/* Wishlist */}
            <Link
              href="/shop?wishlist=true"
              aria-label="Wishlist"
              className="clay-pill relative hidden h-10 w-10 items-center justify-center transition-transform hover:-translate-y-0.5 md:flex"
            >
              <Heart className="h-4 w-4 stroke-[1.75]" />
              {wishlistCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--accent)] px-1 text-[9px] font-bold text-[var(--accent-contrast)]">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <motion.button
              id="nav-cart-btn"
              key={cartBounceKey}
              initial={cartBounceKey > 0 ? { scale: 1 } : false}
              animate={
                cartBounceKey > 0
                  ? { scale: [1, 1.18, 0.94, 1.04, 1] }
                  : undefined
              }
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label="Shopping bag"
              className="clay-btn-primary h-9 px-3 sm:h-10 sm:px-4"
            >
              <ShoppingBag className="h-3.5 w-3.5 stroke-[2]" />
              <motion.span
                key={`count-${totalItems}`}
                initial={{ scale: 0.7, opacity: 0.6 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 24 }}
                className="text-[11px] font-bold tabular-nums"
              >
                {totalItems}
              </motion.span>
            </motion.button>

            {/* Mobile menu trigger */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="clay-pill flex h-9 w-9 cursor-pointer items-center justify-center sm:h-10 sm:w-10 lg:hidden"
            >
              <Menu className="h-4 w-4 stroke-[1.8]" />
            </button>
          </div>
        </div>

        {/* Floating Clay Mega Menu */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="clay-card mx-auto mt-3 hidden max-w-[1400px] p-8 lg:block"
            >
              <div className="grid grid-cols-12 gap-8">
                <div className="col-span-3 space-y-4">
                  <p className="editorial-label text-[var(--text-muted)]">
                    Men&apos;s Categories
                  </p>
                  <ul className="space-y-2">
                    <li>
                      <Link
                        href="/shop"
                        className="block rounded-xl px-3 py-2 text-sm font-semibold text-[var(--text)] transition-colors hover:bg-[var(--bg-2)]"
                      >
                        All Menswear (14)
                      </Link>
                    </li>
                    {CATEGORIES.map((cat) => (
                      <li key={cat}>
                        <Link
                          href={`/shop?category=${encodeURIComponent(cat)}`}
                          className="block rounded-xl px-3 py-2 text-sm font-medium text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-2)] hover:text-[var(--text)]"
                        >
                          {cat}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="col-span-3 space-y-4">
                  <p className="editorial-label text-[var(--text-muted)]">
                    Capsules
                  </p>
                  <ul className="space-y-2">
                    {["Nocturne", "Atelier 01", "Essentialité"].map((cap) => (
                      <li key={cap}>
                        <Link
                          href={`/shop?collection=${encodeURIComponent(cap)}`}
                          className="flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-2)] hover:text-[var(--text)]"
                        >
                          <span>{cap}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                        </Link>
                      </li>
                    ))}
                    <li className="pt-2">
                      <Link
                        href="/login"
                        className="clay-btn-secondary inline-flex px-4 py-2 text-[10px]"
                      >
                        Member Catalog →
                      </Link>
                    </li>
                  </ul>
                </div>

                <div className="col-span-6 grid grid-cols-2 gap-5">
                  {[
                    {
                      href: "/product/valmont-double-faced-cashmere-overcoat",
                      src: "/images/hero-campaign.jpg",
                      label: "Signature",
                      name: "Valmont Overcoat",
                    },
                    {
                      href: "/product/vendome-noir-tailored-suit",
                      src: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=85",
                      label: "Atelier 01",
                      name: "Vendôme Suit",
                    },
                  ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="clay-card-sm group overflow-hidden p-2.5 transition-transform duration-300 hover:-translate-y-1"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden rounded-[16px]">
                        <Image
                          src={item.src}
                          alt={item.name}
                          fill
                          sizes="300px"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                        <div className="absolute bottom-3 left-3.5 right-3.5">
                          <span className="inline-block rounded-full bg-white/90 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-black">
                            {item.label}
                          </span>
                          <p className="mt-1.5 font-display text-base font-bold text-white">
                            {item.name}
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Full-Screen Clay Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[var(--bg)] p-5 lg:hidden"
          >
            <div className="clay-pill flex h-16 items-center justify-between px-5">
              <Image
                src="/logo.svg"
                alt="NEUKVANE"
                width={120}
                height={40}
                className="h-8 w-auto"
                style={{ filter: isLight ? "invert(1)" : "none" }}
              />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="clay-pill flex h-10 w-10 cursor-pointer items-center justify-center"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav className="my-auto flex flex-col gap-3">
              {[
                { label: "Men's Collection", href: "/shop" },
                { label: "Client Portal", href: "/login" },
                { label: "Lookbook", href: "/lookbook" },
                { label: "Our Story", href: "/about" },
                { label: "Contact", href: "/contact" },
              ].map((link, idx) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * idx }}
                >
                  <Link
                    href={link.href}
                    className="clay-card-sm block px-6 py-4 font-display text-2xl font-bold tracking-tight text-[var(--text)]"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="clay-card-sm flex items-center justify-between px-6 py-4">
              <span className="editorial-label text-[var(--text-muted)]">Currency</span>
              <div className="flex gap-2">
                {(["USD", "INR"] as const).map((curr) => (
                  <button
                    key={curr}
                    type="button"
                    onClick={() => setCurrency(curr)}
                    className={`cursor-pointer rounded-full px-4 py-1.5 text-[10px] font-bold tracking-[0.15em] ${
                      currency === curr
                        ? "bg-[var(--accent)] text-[var(--accent-contrast)]"
                        : "clay-inset text-[var(--text-muted)]"
                    }`}
                  >
                    {curr}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
