"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X, Check, ShoppingBag } from "lucide-react";
import { useMaisonStore } from "@/store/useStore";

export function ToastContainer() {
  const toasts = useMaisonStore((s) => s.toasts);
  const dismissToast = useMaisonStore((s) => s.dismissToast);
  const setCartOpen = useMaisonStore((s) => s.setCartOpen);

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-4 bottom-20 z-[100] flex flex-col items-center gap-3 sm:inset-x-auto sm:bottom-6 sm:right-6 sm:items-end"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.94 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="clay-card-sm pointer-events-auto flex w-full max-w-sm items-start gap-3 px-4 py-3.5 sm:w-auto sm:min-w-[300px]"
          >
            <span className="clay-inset mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[var(--text)]">
              <Check className="h-3.5 w-3.5" />
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--text)]">
                {toast.title}
              </p>
              {toast.description && (
                <p className="mt-1 truncate text-xs text-[var(--text-muted)]">
                  {toast.description}
                </p>
              )}
              {toast.actionLabel && (
                <button
                  type="button"
                  onClick={() => {
                    dismissToast(toast.id);
                    setCartOpen(true);
                  }}
                  className="clay-pill mt-2 inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--text)] cursor-pointer transition-transform hover:scale-105"
                >
                  <ShoppingBag className="h-3 w-3" />
                  {toast.actionLabel}
                </button>
              )}
            </div>
            <button
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="text-[var(--text-muted)] transition-colors hover:text-[var(--text)] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
