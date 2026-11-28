"use client";

import { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  User,
  MapPin,
  ShoppingBag,
  LogOut,
  Plus,
  Trash2,
  Check,
  Search,
  Heart,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { useMaisonStore } from "@/store/useStore";
import { PRODUCTS, CATEGORIES } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/Button";

export function AccountPortal() {
  const user = useMaisonStore((s) => s.user);
  const addresses = useMaisonStore((s) => s.addresses);
  const wishlist = useMaisonStore((s) => s.wishlist);
  const currency = useMaisonStore((s) => s.currency);
  const theme = useMaisonStore((s) => s.theme);
  const login = useMaisonStore((s) => s.login);
  const logout = useMaisonStore((s) => s.logout);
  const addAddress = useMaisonStore((s) => s.addAddress);
  const removeAddress = useMaisonStore((s) => s.removeAddress);
  const setDefaultAddress = useMaisonStore((s) => s.setDefaultAddress);
  const addToCart = useMaisonStore((s) => s.addToCart);

  const [mounted, setMounted] = useState(false);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  useEffect(() => setMounted(true), []);
  const isLight = !mounted || theme === "light";

  // Auth form state
  const [authMode, setAuthMode] = useState<"signin" | "register">("signin");
  const [nameInput, setNameInput] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");

  // Portal tabs
  const [activeTab, setActiveTab] = useState<
    "catalog" | "addresses" | "wishlist"
  >("catalog");

  // Catalog browser state inside portal
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [sizeSelections, setSizeSelections] = useState<Record<string, string>>(
    {}
  );
  const [colorSelections, setColorSelections] = useState<
    Record<string, string>
  >({});

  // Address form state
  const [addrLabel, setAddrLabel] = useState("Residence");
  const [addrFirst, setAddrFirst] = useState("");
  const [addrLast, setAddrLast] = useState("");
  const [addrPhone, setAddrPhone] = useState("");
  const [addrStreet, setAddrStreet] = useState("");
  const [addrCity, setAddrCity] = useState("");
  const [addrState, setAddrState] = useState("");
  const [addrPostal, setAddrPostal] = useState("");
  const [addrCountry, setAddrCountry] = useState("India");

  const filteredCatalog = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (selectedCategory !== "All" && p.category !== selectedCategory)
        return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    });
  }, [query, selectedCategory]);

  const savedProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlist.includes(p.id)),
    [wishlist]
  );

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) return;
    const derivedName =
      authMode === "register" && nameInput.trim()
        ? nameInput
        : emailInput.split("@")[0].replace(/[._-]/g, " ");
    login(derivedName, emailInput);
  };

  const handleDemoLogin = () => {
    login("Aarav Mehta", "aarav@neukvane.atelier");
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addrStreet.trim() || !addrCity.trim()) return;
    addAddress({
      label: addrLabel.trim() || "Residence",
      firstName: addrFirst.trim() || user?.name.split(" ")[0] || "Client",
      lastName: addrLast.trim() || user?.name.split(" ")[1] || "",
      phone: addrPhone.trim(),
      street: addrStreet.trim(),
      city: addrCity.trim(),
      state: addrState.trim(),
      postalCode: addrPostal.trim(),
      country: addrCountry.trim() || "India",
      isDefault: addresses.length === 0,
    });
    setAddrStreet("");
    setAddrCity("");
    setAddrState("");
    setAddrPostal("");
    setAddrPhone("");
  };

  if (!user) {
    return (
      <div className="mx-auto max-w-6xl px-4 pt-32 pb-24 md:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Brand Clay Card */}
          <div className="clay-card flex flex-col justify-between space-y-6 p-6 sm:p-8 md:p-10 lg:col-span-6">
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-4">
                <Image
                  src="/logo.svg"
                  alt="NEUKVANE"
                  width={160}
                  height={52}
                  className="h-11 w-auto object-contain"
                  style={{ filter: isLight ? "invert(1)" : "none" }}
                  priority
                />
                <span className="clay-inset rounded-full px-3.5 py-1.5 editorial-label text-[var(--text-muted)]">
                  Private Access
                </span>
              </div>

              <h1 className="font-display text-3xl font-extrabold leading-[1.02] tracking-tight sm:text-4xl md:text-5xl">
                Enter the NEUKVANE Client Catalog.
              </h1>
              <p className="max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
                Sign in to browse our full menswear archive, select exact
                tailoring sizes and colorways, manage your saved delivery
                addresses, and streamline checkout.
              </p>
            </div>

            <div className="space-y-2.5 pt-2">
              {[
                "Instant access to numbered Men's Outerwear & Barathea Tailoring",
                "Save multiple delivery addresses for rapid dispatch",
                "Client-side demo session (persisted locally in your browser)",
              ].map((line) => (
                <div
                  key={line}
                  className="clay-inset flex items-center gap-3 rounded-2xl px-4 py-3 text-xs text-[var(--text-muted)]"
                >
                  <Check className="h-3.5 w-3.5 shrink-0 text-[var(--text)]" />
                  <span>{line}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Auth Clay Card */}
          <div className="lg:col-span-6">
            <div className="clay-card h-full p-6 sm:p-8 md:p-10">
              <div className="clay-inset flex rounded-full p-1.5">
                <button
                  type="button"
                  onClick={() => setAuthMode("signin")}
                  className={`flex-1 rounded-full py-2.5 text-center text-[11px] font-bold uppercase tracking-[0.16em] transition-all cursor-pointer ${
                    authMode === "signin"
                      ? "bg-[var(--accent)] text-[var(--accent-contrast)] shadow-[var(--clay-pill-dark)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  Client Sign In
                </button>
                <button
                  type="button"
                  onClick={() => setAuthMode("register")}
                  className={`flex-1 rounded-full py-2.5 text-center text-[11px] font-bold uppercase tracking-[0.16em] transition-all cursor-pointer ${
                    authMode === "register"
                      ? "bg-[var(--accent)] text-[var(--accent-contrast)] shadow-[var(--clay-pill-dark)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  Create Account
                </button>
              </div>

              <form onSubmit={handleAuthSubmit} className="mt-7 space-y-5">
                {authMode === "register" && (
                  <label className="block space-y-2 text-xs">
                    <span className="editorial-label text-[var(--text-muted)]">
                      Full Name
                    </span>
                    <input
                      type="text"
                      required
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      placeholder="Aarav Mehta"
                      className="clay-inset h-12 w-full rounded-full px-5 text-sm text-[var(--text)] focus:outline-none"
                    />
                  </label>
                )}

                <label className="block space-y-2 text-xs">
                  <span className="editorial-label text-[var(--text-muted)]">
                    Email Address
                  </span>
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="client@neukvane.atelier"
                    className="clay-inset h-12 w-full rounded-full px-5 text-sm text-[var(--text)] focus:outline-none"
                  />
                </label>

                <label className="block space-y-2 text-xs">
                  <span className="editorial-label text-[var(--text-muted)]">
                    Password
                  </span>
                  <input
                    type="password"
                    required
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="••••••••"
                    className="clay-inset h-12 w-full rounded-full px-5 text-sm text-[var(--text)] focus:outline-none"
                  />
                </label>

                <Button type="submit" variant="primary" size="lg" className="w-full">
                  {authMode === "signin"
                    ? "Sign In to Catalog"
                    : "Create Private Account"}
                </Button>
              </form>

              <div className="hairline-gradient my-6" />

              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={handleDemoLogin}
                className="w-full"
              >
                <Sparkles className="h-3.5 w-3.5" />
                One-Click Demo Member Sign In
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 pt-32 pb-24 md:px-8">
      {/* Member Header Clay Card */}
      <div className="clay-card flex flex-col justify-between gap-6 p-6 md:flex-row md:items-center md:p-8">
        <div className="flex items-center gap-6">
          <div className="clay-card flex h-16 w-16 shrink-0 items-center justify-center rounded-[20px] p-3 sm:h-[72px] sm:w-[72px] sm:rounded-[22px]">
            <Image
              src="/logo.svg"
              alt="NEUKVANE"
              width={48}
              height={48}
              className="h-full w-auto object-contain"
              style={{ filter: "invert(1)" }}
            />
          </div>
          <div>
            <span className="clay-inset inline-block rounded-full px-3 py-1 editorial-label text-[var(--text-muted)]">
              {user.tier}
            </span>
            <h1 className="mt-2 font-display text-2xl font-extrabold tracking-tight sm:text-3xl md:text-4xl">
              Welcome, {user.name}
            </h1>
            <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">
              {user.email}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button asChild variant="outline" size="sm">
            <Link href="/checkout">
              Go to Checkout
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={logout}
            className="text-[var(--text-muted)]"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </Button>
        </div>
      </div>

      {/* Clay Pill Tab Navigation */}
      <div className="mt-7 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setActiveTab("catalog")}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-[11px] font-bold uppercase tracking-[0.16em] transition-all cursor-pointer ${
            activeTab === "catalog"
              ? "clay-btn-primary"
              : "clay-pill text-[var(--text-muted)] hover:text-[var(--text)]"
          }`}
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          Member Catalog ({PRODUCTS.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("addresses")}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-[11px] font-bold uppercase tracking-[0.16em] transition-all cursor-pointer ${
            activeTab === "addresses"
              ? "clay-btn-primary"
              : "clay-pill text-[var(--text-muted)] hover:text-[var(--text)]"
          }`}
        >
          <MapPin className="h-3.5 w-3.5" />
          Saved Addresses ({addresses.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("wishlist")}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-[11px] font-bold uppercase tracking-[0.16em] transition-all cursor-pointer ${
            activeTab === "wishlist"
              ? "clay-btn-primary"
              : "clay-pill text-[var(--text-muted)] hover:text-[var(--text)]"
          }`}
        >
          <Heart className="h-3.5 w-3.5" />
          Saved Wishlist ({savedProducts.length})
        </button>
      </div>

      {/* TAB 1: Interactive Member Catalog */}
      {activeTab === "catalog" && (
        <div className="mt-8 space-y-8">
          <div className="clay-card-sm flex flex-col justify-between gap-4 p-4 md:flex-row md:items-center">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Find coats, suits, cashmere, leather..."
                className="clay-inset h-11 w-full rounded-full pl-11 pr-4 text-sm text-[var(--text)] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {["All", ...CATEGORIES].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-4 py-2 text-[10px] font-bold uppercase tracking-[0.14em] transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-[var(--accent)] text-[var(--accent-contrast)] shadow-[var(--clay-pill-dark)]"
                      : "clay-inset text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredCatalog.map((product) => {
              const chosenSize =
                sizeSelections[product.id] ||
                (product.sizes.includes("M") ? "M" : product.sizes[0]);
              const chosenColor =
                colorSelections[product.id] || product.colors[0].name;

              return (
                <div
                  key={product.id}
                  className="clay-card flex flex-col justify-between p-5 transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="flex gap-4">
                    <Link
                      href={`/product/${product.slug}`}
                      className="relative h-36 w-28 shrink-0 overflow-hidden rounded-[20px] bg-[var(--bg-2)]"
                    >
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        sizes="120px"
                        className="object-cover"
                      />
                    </Link>

                    <div className="flex-1 min-w-0">
                      <span className="clay-inset inline-block rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                        {product.category}
                      </span>
                      <Link href={`/product/${product.slug}`}>
                        <h3 className="mt-2 font-display text-lg font-bold leading-snug hover:opacity-70">
                          {product.name}
                        </h3>
                      </Link>
                      <p className="mt-1 line-clamp-2 text-xs text-[var(--text-muted)]">
                        {product.subtitle}
                      </p>
                      <p className="mt-2 font-display text-base font-extrabold">
                        {formatPrice(
                          product.priceUSD,
                          product.priceINR,
                          currency
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 space-y-4 border-t border-[var(--border)] pt-4">
                    {/* Colorway */}
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                        Shade: {chosenColor}
                      </span>
                      <div className="flex gap-2">
                        {product.colors.map((c) => (
                          <button
                            key={c.name}
                            type="button"
                            onClick={() =>
                              setColorSelections((prev) => ({
                                ...prev,
                                [product.id]: c.name,
                              }))
                            }
                            aria-label={`Select ${c.name}`}
                            className={`flex h-6 w-6 items-center justify-center rounded-full border-2 transition-transform cursor-pointer ${
                              chosenColor === c.name
                                ? "border-[var(--text)] scale-110"
                                : "border-transparent"
                            }`}
                          >
                            <span
                              style={{ backgroundColor: c.hex }}
                              className="h-4 w-4 rounded-full border border-black/15"
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Size Pills */}
                    <div className="flex flex-wrap gap-1.5">
                      {product.sizes.map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() =>
                            setSizeSelections((prev) => ({
                              ...prev,
                              [product.id]: size,
                            }))
                          }
                          className={`min-w-9 rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] transition-all cursor-pointer ${
                            chosenSize === size
                              ? "bg-[var(--accent)] text-[var(--accent-contrast)] shadow-sm"
                              : "clay-inset text-[var(--text-muted)] hover:text-[var(--text)]"
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>

                    <Button
                      type="button"
                      variant="primary"
                      size="sm"
                      className="w-full"
                      onClick={(e) => {
                        const card = e.currentTarget.closest(".clay-card");
                        const thumb = card?.querySelector("img");
                        const rect = thumb?.getBoundingClientRect();
                        addToCart(
                          {
                            productId: product.id,
                            slug: product.slug,
                            name: product.name,
                            priceUSD: product.priceUSD,
                            priceINR: product.priceINR,
                            image: product.images[0],
                            size: chosenSize,
                            color: chosenColor,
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
                        setRecentlyAddedId(product.id);
                        setTimeout(() => setRecentlyAddedId(null), 1100);
                      }}
                    >
                      {recentlyAddedId === product.id ? (
                        <span className="flex items-center gap-1.5">
                          <Check className="h-3.5 w-3.5" />
                          Added to Bag
                        </span>
                      ) : (
                        `Select ${chosenSize} · Add to Bag`
                      )}
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: Saved Addresses */}
      {activeTab === "addresses" && (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <p className="editorial-label text-[var(--text-muted)]">
              Saved Delivery Destinations
            </p>
            {addresses.length === 0 ? (
              <div className="clay-card p-10 text-center">
                <p className="font-display text-2xl font-bold">
                  No saved addresses yet
                </p>
                <p className="mt-2 text-xs text-[var(--text-muted)]">
                  Add a shipping address to auto-fill your NEUKVANE checkout.
                </p>
              </div>
            ) : (
              addresses.map((addr) => (
                <div
                  key={addr.id}
                  className="clay-card p-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="editorial-label text-[var(--text)]">
                          {addr.label}
                        </span>
                        {addr.isDefault && (
                          <span className="clay-inset rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--text)]">
                            Default
                          </span>
                        )}
                      </div>
                      <p className="mt-3 font-display text-xl font-bold">
                        {addr.firstName} {addr.lastName}
                      </p>
                      <p className="mt-1 text-sm text-[var(--text-muted)]">
                        {addr.street}
                        <br />
                        {addr.city}
                        {addr.state ? `, ${addr.state}` : ""} {addr.postalCode}
                        <br />
                        {addr.country}
                        {addr.phone ? ` · ${addr.phone}` : ""}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeAddress(addr.id)}
                      aria-label={`Remove ${addr.label}`}
                      className="clay-pill flex h-9 w-9 cursor-pointer items-center justify-center text-[var(--text-muted)] hover:text-[var(--text)]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  {!addr.isDefault && (
                    <button
                      type="button"
                      onClick={() => setDefaultAddress(addr.id)}
                      className="clay-btn-secondary mt-4 px-4 py-2 text-[10px] cursor-pointer"
                    >
                      Set as Default Address
                    </button>
                  )}
                </div>
              ))
            )}
          </div>

          <div className="lg:col-span-6">
            <form
              onSubmit={handleAddAddress}
              className="clay-card space-y-4 p-6 md:p-8"
            >
              <p className="editorial-label text-[var(--text)]">
                Add New Delivery Address
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="space-y-1.5 text-xs">
                  <span className="editorial-label text-[var(--text-muted)]">
                    Address Label
                  </span>
                  <input
                    type="text"
                    value={addrLabel}
                    onChange={(e) => setAddrLabel(e.target.value)}
                    placeholder="Home / Studio"
                    className="clay-inset h-11 w-full rounded-full px-4 text-sm text-[var(--text)] focus:outline-none"
                  />
                </label>
                <label className="space-y-1.5 text-xs">
                  <span className="editorial-label text-[var(--text-muted)]">
                    Telephone
                  </span>
                  <input
                    type="tel"
                    value={addrPhone}
                    onChange={(e) => setAddrPhone(e.target.value)}
                    placeholder="+91 98201 00000"
                    className="clay-inset h-11 w-full rounded-full px-4 text-sm text-[var(--text)] focus:outline-none"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="space-y-1.5 text-xs">
                  <span className="editorial-label text-[var(--text-muted)]">
                    First Name
                  </span>
                  <input
                    type="text"
                    required
                    value={addrFirst}
                    onChange={(e) => setAddrFirst(e.target.value)}
                    placeholder="Aarav"
                    className="clay-inset h-11 w-full rounded-full px-4 text-sm text-[var(--text)] focus:outline-none"
                  />
                </label>
                <label className="space-y-1.5 text-xs">
                  <span className="editorial-label text-[var(--text-muted)]">
                    Last Name
                  </span>
                  <input
                    type="text"
                    required
                    value={addrLast}
                    onChange={(e) => setAddrLast(e.target.value)}
                    placeholder="Mehta"
                    className="clay-inset h-11 w-full rounded-full px-4 text-sm text-[var(--text)] focus:outline-none"
                  />
                </label>
              </div>

              <label className="block space-y-1.5 text-xs">
                <span className="editorial-label text-[var(--text-muted)]">
                  Street Address
                </span>
                <input
                  type="text"
                  required
                  value={addrStreet}
                  onChange={(e) => setAddrStreet(e.target.value)}
                  placeholder="18 Carmichael Road, Apartment 4B"
                  className="clay-inset h-11 w-full rounded-full px-4 text-sm text-[var(--text)] focus:outline-none"
                />
              </label>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="space-y-1.5 text-xs">
                  <span className="editorial-label text-[var(--text-muted)]">
                    City
                  </span>
                  <input
                    type="text"
                    required
                    value={addrCity}
                    onChange={(e) => setAddrCity(e.target.value)}
                    placeholder="Mumbai"
                    className="clay-inset h-11 w-full rounded-full px-4 text-sm text-[var(--text)] focus:outline-none"
                  />
                </label>
                <label className="space-y-1.5 text-xs">
                  <span className="editorial-label text-[var(--text-muted)]">
                    State / Province
                  </span>
                  <input
                    type="text"
                    value={addrState}
                    onChange={(e) => setAddrState(e.target.value)}
                    placeholder="Maharashtra"
                    className="clay-inset h-11 w-full rounded-full px-4 text-sm text-[var(--text)] focus:outline-none"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="space-y-1.5 text-xs">
                  <span className="editorial-label text-[var(--text-muted)]">
                    Postal Code
                  </span>
                  <input
                    type="text"
                    required
                    value={addrPostal}
                    onChange={(e) => setAddrPostal(e.target.value)}
                    placeholder="400026"
                    className="clay-inset h-11 w-full rounded-full px-4 text-sm text-[var(--text)] focus:outline-none"
                  />
                </label>
                <label className="space-y-1.5 text-xs">
                  <span className="editorial-label text-[var(--text-muted)]">
                    Country
                  </span>
                  <input
                    type="text"
                    required
                    value={addrCountry}
                    onChange={(e) => setAddrCountry(e.target.value)}
                    placeholder="India"
                    className="clay-inset h-11 w-full rounded-full px-4 text-sm text-[var(--text)] focus:outline-none"
                  />
                </label>
              </div>

              <Button type="submit" variant="primary" size="lg" className="w-full">
                <Plus className="h-3.5 w-3.5" />
                Save Address
              </Button>
            </form>
          </div>
        </div>
      )}

      {/* TAB 3: Saved Wishlist */}
      {activeTab === "wishlist" && (
        <div className="mt-8">
          {savedProducts.length === 0 ? (
            <div className="clay-card py-20 text-center">
              <User className="mx-auto h-9 w-9 stroke-[1.4] text-[var(--text-muted)]" />
              <p className="mt-4 font-display text-2xl font-bold">
                No pieces saved to your wishlist yet
              </p>
              <Button
                type="button"
                variant="outline"
                className="mt-6"
                onClick={() => setActiveTab("catalog")}
              >
                Browse Member Catalog
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {savedProducts.map((prod) => (
                <div
                  key={prod.id}
                  className="clay-card space-y-3 p-4"
                >
                  <Link
                    href={`/product/${prod.slug}`}
                    className="relative block aspect-[3/4] overflow-hidden rounded-[20px] bg-[var(--bg-2)]"
                  >
                    <Image
                      src={prod.images[0]}
                      alt={prod.name}
                      fill
                      sizes="280px"
                      className="object-cover"
                    />
                  </Link>
                  <p className="font-display text-base font-bold">{prod.name}</p>
                  <p className="text-xs font-bold text-[var(--text-muted)]">
                    {formatPrice(prod.priceUSD, prod.priceINR, currency)}
                  </p>
                  <Button
                    type="button"
                    variant="primary"
                    size="sm"
                    className="w-full"
                    onClick={(e) => {
                      const card = e.currentTarget.closest(".clay-card");
                      const thumb = card?.querySelector("img");
                      const rect = thumb?.getBoundingClientRect();
                      addToCart(
                        {
                          productId: prod.id,
                          slug: prod.slug,
                          name: prod.name,
                          priceUSD: prod.priceUSD,
                          priceINR: prod.priceINR,
                          image: prod.images[0],
                          size: prod.sizes.includes("M") ? "M" : prod.sizes[0],
                          color: prod.colors[0].name,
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
                      setRecentlyAddedId(prod.id);
                      setTimeout(() => setRecentlyAddedId(null), 1100);
                    }}
                  >
                    {recentlyAddedId === prod.id ? "Added ✓" : "Add to Bag"}
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
