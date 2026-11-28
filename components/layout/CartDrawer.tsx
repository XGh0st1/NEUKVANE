"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, Minus, Plus, Trash2, ArrowRight, ShoppingBag } from "lucide-react";
import { useMaisonStore } from "@/store/useStore";
import { formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/Button";

export function CartDrawer() {
  const isCartOpen = useMaisonStore((s) => s.isCartOpen);
  const setCartOpen = useMaisonStore((s) => s.setCartOpen);
  const cart = useMaisonStore((s) => s.cart);
  const currency = useMaisonStore((s) => s.currency);
  const updateQuantity = useMaisonStore((s) => s.updateQuantity);
  const removeFromCart = useMaisonStore((s) => s.removeFromCart);

  const subtotalUSD = cart.reduce((sum, item) => sum + item.priceUSD * item.quantity, 0);
  const subtotalINR = cart.reduce((sum, item) => sum + item.priceINR * item.quantity, 0);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm"
          />

          <motion.aside
            aria-label="Shopping bag"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-3 right-3 z-50 flex w-[calc(100%-1.5rem)] max-w-md flex-col rounded-[32px] bg-[var(--bg)] p-5 text-[var(--text)] shadow-2xl border border-[var(--border)]"
          >
            {/* Header */}
            <div className="clay-card-sm flex items-center justify-between px-5 py-4">
              <div>
                <p className="editorial-label text-[var(--text-muted)]">Atelier Bag</p>
                <p className="mt-1 font-display text-xl font-bold">
                  {cart.reduce((a, b) => a + b.quantity, 0)} Selected Pieces
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close shopping bag"
                className="clay-pill flex h-10 w-10 cursor-pointer items-center justify-center text-[var(--text)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Items */}
            <div className="mt-4 flex-1 overflow-y-auto pr-1">
              {cart.length === 0 ? (
                <div className="clay-card flex h-full flex-col items-center justify-center p-8 text-center">
                  <div className="clay-inset flex h-16 w-16 items-center justify-center rounded-full">
                    <ShoppingBag className="h-7 w-7 stroke-[1.5] text-[var(--text-muted)]" />
                  </div>
                  <p className="mt-5 font-display text-2xl font-bold">
                    Your bag is empty
                  </p>
                  <p className="mt-2 max-w-xs text-xs leading-relaxed text-[var(--text-muted)]">
                    Explore our numbered Outerwear, Tailoring, and Knitwear
                    editions crafted in Paris.
                  </p>
                  <Button
                    asChild
                    variant="primary"
                    className="mt-6"
                    onClick={() => setCartOpen(false)}
                  >
                    <Link href="/shop">Explore Collection</Link>
                  </Button>
                </div>
              ) : (
                <ul className="space-y-4">
                  <AnimatePresence initial={false}>
                    {cart.map((item) => {
                      const key = `${item.productId}-${item.size}-${item.color}`;
                      return (
                        <motion.li
                          key={key}
                          layout
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: 24 }}
                          className="clay-card-sm flex gap-4 p-3.5"
                        >
                          <Link
                            href={`/product/${item.slug}`}
                            onClick={() => setCartOpen(false)}
                            className="relative h-24 w-20 shrink-0 overflow-hidden rounded-[16px] bg-[var(--bg-2)]"
                          >
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              sizes="80px"
                              className="object-cover"
                            />
                          </Link>

                          <div className="flex flex-1 flex-col justify-between">
                            <div>
                              <div className="flex items-start justify-between gap-2">
                                <Link
                                  href={`/product/${item.slug}`}
                                  onClick={() => setCartOpen(false)}
                                  className="font-display text-sm font-bold leading-snug hover:opacity-70"
                                >
                                  {item.name}
                                </Link>
                                <button
                                  type="button"
                                  onClick={() =>
                                    removeFromCart(item.productId, item.size, item.color)
                                  }
                                  aria-label={`Remove ${item.name}`}
                                  className="cursor-pointer text-[var(--text-muted)] hover:text-[var(--text)]"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                                {item.color} · Size {item.size}
                              </p>
                            </div>

                            <div className="mt-3 flex items-center justify-between">
                              <div className="clay-inset flex items-center rounded-full p-0.5">
                                <button
                                  type="button"
                                  aria-label="Decrease quantity"
                                  onClick={() =>
                                    updateQuantity(
                                      item.productId,
                                      item.size,
                                      item.color,
                                      item.quantity - 1
                                    )
                                  }
                                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[var(--text-muted)] hover:text-[var(--text)]"
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="min-w-6 text-center text-xs font-bold">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  aria-label="Increase quantity"
                                  onClick={() =>
                                    updateQuantity(
                                      item.productId,
                                      item.size,
                                      item.color,
                                      item.quantity + 1
                                    )
                                  }
                                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[var(--text-muted)] hover:text-[var(--text)]"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>
                              <p className="font-display text-sm font-bold">
                                {formatPrice(
                                  item.priceUSD * item.quantity,
                                  item.priceINR * item.quantity,
                                  currency
                                )}
                              </p>
                            </div>
                          </div>
                        </motion.li>
                      );
                    })}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="clay-card-sm mt-4 p-5">
                <div className="flex items-center justify-between">
                  <span className="editorial-label text-[var(--text-muted)]">Subtotal</span>
                  <span className="font-display text-2xl font-bold">
                    {formatPrice(subtotalUSD, subtotalINR, currency)}
                  </span>
                </div>
                <p className="mt-2 text-xs text-[var(--text-muted)]">
                  Complimentary insured courier delivery & archival packaging.
                </p>
                <div className="mt-4">
                  <Button
                    asChild
                    variant="primary"
                    size="lg"
                    className="w-full"
                    onClick={() => setCartOpen(false)}
                  >
                    <Link href="/checkout">
                      Proceed to Checkout
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
