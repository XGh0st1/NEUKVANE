"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Lock, ArrowLeft, ShoppingBag } from "lucide-react";
import { useMaisonStore } from "@/store/useStore";
import { formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/Button";

export default function CheckoutPage() {
  const cart = useMaisonStore((s) => s.cart);
  const user = useMaisonStore((s) => s.user);
  const addresses = useMaisonStore((s) => s.addresses);
  const currency = useMaisonStore((s) => s.currency);
  const pushToast = useMaisonStore((s) => s.pushToast);

  const defaultAddr =
    addresses.find((a) => a.isDefault) ?? addresses[0] ?? null;

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [country, setCountry] = useState("");

  useEffect(() => {
    if (user && !email) setEmail(user.email);
    if (defaultAddr) {
      setFirstName((v) => v || defaultAddr.firstName);
      setLastName((v) => v || defaultAddr.lastName);
      setPhone((v) => v || defaultAddr.phone);
      setStreet((v) => v || defaultAddr.street);
      setCity((v) => v || defaultAddr.city);
      setPostalCode((v) => v || defaultAddr.postalCode);
      setCountry((v) => v || defaultAddr.country);
    }
  }, [user, defaultAddr, email]);

  const subtotalUSD = cart.reduce(
    (sum, item) => sum + item.priceUSD * item.quantity,
    0
  );
  const subtotalINR = cart.reduce(
    (sum, item) => sum + item.priceINR * item.quantity,
    0
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    pushToast({
      title: "Checkout coming soon",
      description:
        "This showcase is frontend-only. Private concierge ordering will connect here.",
      variant: "accent",
    });
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 pt-32 pb-24 md:px-8">
      <Link
        href="/shop"
        className="clay-btn-secondary inline-flex h-10 px-5 text-[10px]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Continue Exploring
      </Link>

      <div className="clay-card mt-6 p-8 md:p-10">
        <span className="clay-inset inline-block rounded-full px-4 py-1.5 editorial-label text-[var(--text-muted)]">
          Atelier Reservation
        </span>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight md:text-5xl">
          Checkout
        </h1>
        <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
          Static preview interface — no payment processing is active
        </p>
      </div>

      {cart.length === 0 ? (
        <div className="clay-card mt-10 flex flex-col items-center justify-center p-16 text-center">
          <div className="clay-inset flex h-16 w-16 items-center justify-center rounded-full">
            <ShoppingBag className="h-7 w-7 stroke-[1.4] text-[var(--text-muted)]" />
          </div>
          <p className="mt-5 font-display text-3xl font-bold">
            Your bag is empty
          </p>
          <p className="mt-2 max-w-sm text-sm text-[var(--text-muted)]">
            Select pieces from our current collection to preview the checkout
            experience.
          </p>
          <Button asChild variant="primary" className="mt-7">
            <Link href="/shop">Return to Collection</Link>
          </Button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact & Shipping Form */}
          <form onSubmit={handleSubmit} className="space-y-8 lg:col-span-7">
            <div className="clay-card space-y-5 p-6 md:p-8">
              <p className="editorial-label text-[var(--text)]">
                01. Client Contact
              </p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="space-y-2 text-xs">
                  <span className="editorial-label text-[var(--text-muted)]">
                    First Name
                  </span>
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Aarav"
                    className="clay-inset h-11 w-full rounded-full px-4 text-sm text-[var(--text)] focus:outline-none"
                  />
                </label>
                <label className="space-y-2 text-xs">
                  <span className="editorial-label text-[var(--text-muted)]">
                    Last Name
                  </span>
                  <input
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Mehta"
                    className="clay-inset h-11 w-full rounded-full px-4 text-sm text-[var(--text)] focus:outline-none"
                  />
                </label>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="space-y-2 text-xs">
                  <span className="editorial-label text-[var(--text-muted)]">
                    Email Address
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="client@neukvane.atelier"
                    className="clay-inset h-11 w-full rounded-full px-4 text-sm text-[var(--text)] focus:outline-none"
                  />
                </label>
                <label className="space-y-2 text-xs">
                  <span className="editorial-label text-[var(--text-muted)]">
                    Telephone
                  </span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98201 44120"
                    className="clay-inset h-11 w-full rounded-full px-4 text-sm text-[var(--text)] focus:outline-none"
                  />
                </label>
              </div>
            </div>

            <div className="clay-card space-y-5 p-6 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="editorial-label text-[var(--text)]">
                  02. White-Glove Delivery Address
                </p>
                {addresses.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {addresses.map((addr) => (
                      <button
                        key={addr.id}
                        type="button"
                        onClick={() => {
                          setFirstName(addr.firstName);
                          setLastName(addr.lastName);
                          setPhone(addr.phone);
                          setStreet(addr.street);
                          setCity(addr.city);
                          setPostalCode(addr.postalCode);
                          setCountry(addr.country);
                        }}
                        className="clay-pill px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--text)] cursor-pointer"
                      >
                        Use {addr.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <label className="block space-y-2 text-xs">
                <span className="editorial-label text-[var(--text-muted)]">
                  Street Address
                </span>
                <input
                  type="text"
                  required
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  placeholder="14 Rue Saint-Honoré"
                  className="clay-inset h-11 w-full rounded-full px-4 text-sm text-[var(--text)] focus:outline-none"
                />
              </label>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <label className="space-y-2 text-xs">
                  <span className="editorial-label text-[var(--text-muted)]">
                    City
                  </span>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Paris"
                    className="clay-inset h-11 w-full rounded-full px-4 text-sm text-[var(--text)] focus:outline-none"
                  />
                </label>
                <label className="space-y-2 text-xs">
                  <span className="editorial-label text-[var(--text-muted)]">
                    Postal Code
                  </span>
                  <input
                    type="text"
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="75001"
                    className="clay-inset h-11 w-full rounded-full px-4 text-sm text-[var(--text)] focus:outline-none"
                  />
                </label>
                <label className="space-y-2 text-xs">
                  <span className="editorial-label text-[var(--text-muted)]">
                    Country
                  </span>
                  <input
                    type="text"
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="France"
                    className="clay-inset h-11 w-full rounded-full px-4 text-sm text-[var(--text)] focus:outline-none"
                  />
                </label>
              </div>
            </div>

            <Button type="submit" variant="primary" size="lg" className="w-full">
              <Lock className="h-3.5 w-3.5" />
              Place Order
            </Button>
          </form>

          {/* Order Summary */}
          <aside className="lg:col-span-5">
            <div className="clay-card sticky top-28 p-6 md:p-8">
              <p className="editorial-label text-[var(--text)]">
                Order Summary
              </p>

              <ul className="mt-6 space-y-4 border-b border-[var(--border)] pb-6">
                {cart.map((item) => (
                  <li
                    key={`${item.productId}-${item.size}-${item.color}`}
                    className="clay-card-sm flex gap-4 p-3"
                  >
                    <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-[14px] bg-[var(--bg-2)]">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="70px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 items-start justify-between gap-2">
                      <div>
                        <p className="font-display text-sm font-bold">{item.name}</p>
                        <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                          {item.color} · Size {item.size} · Qty {item.quantity}
                        </p>
                      </div>
                      <p className="font-display text-sm font-bold">
                        {formatPrice(
                          item.priceUSD * item.quantity,
                          item.priceINR * item.quantity,
                          currency
                        )}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between text-[var(--text-muted)]">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotalUSD, subtotalINR, currency)}</span>
                </div>
                <div className="flex justify-between text-[var(--text-muted)]">
                  <span>Insured Atelier Courier</span>
                  <span className="font-semibold text-[var(--text)]">Complimentary</span>
                </div>
                <div className="hairline-gradient my-4" />
                <div className="flex items-baseline justify-between">
                  <span className="editorial-label text-[var(--text)]">
                    Total
                  </span>
                  <span className="font-display text-3xl font-extrabold">
                    {formatPrice(subtotalUSD, subtotalINR, currency)}
                  </span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
