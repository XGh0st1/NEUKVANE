"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const BRAND_LETTERS = ["N", "E", "U", "K", "V", "A", "N", "E"];

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }

    const exitTimer = setTimeout(() => setExiting(true), 1250);
    const hideTimer = setTimeout(() => setVisible(false), 1920);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[120] flex h-dvh w-screen items-center justify-center overflow-hidden pointer-events-auto"
        >
          {/* Left & Right Sculpted Split Curtains */}
          <motion.div
            initial={{ x: "0%" }}
            animate={{ x: exiting ? "-100%" : "0%" }}
            transition={{ duration: 0.65, ease: [0.77, 0, 0.175, 1] }}
            className="absolute inset-y-0 left-0 w-1/2 bg-[var(--bg)]"
          />
          <motion.div
            initial={{ x: "0%" }}
            animate={{ x: exiting ? "100%" : "0%" }}
            transition={{ duration: 0.65, ease: [0.77, 0, 0.175, 1] }}
            className="absolute inset-y-0 right-0 w-1/2 bg-[var(--bg)]"
          />

          {/* Center Sculpted Clay Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 14 }}
            animate={
              exiting
                ? { opacity: 0, scale: 0.94, y: -14 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex w-full max-w-md flex-col items-center px-6 text-center"
          >
            {/* Floating 3D Clay Emblem Medallion */}
            <motion.div
              initial={{ scale: 0.75, rotate: -8, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{
                type: "spring",
                stiffness: 220,
                damping: 20,
              }}
              className="clay-card flex h-24 w-24 items-center justify-center rounded-[30px] p-5 sm:h-28 sm:w-28 sm:rounded-[34px]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="120 0 170 86"
                fill="none"
                className="h-full w-full text-[var(--text)]"
              >
                <motion.path
                  d="M136 74 C150 56, 162 32, 174 20 L200 20 L226 44 L268 18 L224 58 L194 34 L180 34 C168 46, 156 62, 136 74 Z"
                  fill="currentColor"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.path
                  d="M178 40 L189 40 L226 70 L256 36 L246 56 L225 78 L178 40 Z"
                  fill="currentColor"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.polygon
                  points="228,36 278,6 280,8 230,39"
                  fill="currentColor"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.45, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>
            </motion.div>

            {/* Staggered Letter Reveal */}
            <div className="mt-7 flex items-center justify-center gap-2 overflow-hidden sm:gap-2.5">
              {BRAND_LETTERS.map((letter, idx) => (
                <motion.span
                  key={`${letter}-${idx}`}
                  initial={{ y: "120%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.14 + idx * 0.045,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="font-display text-xl font-extrabold tracking-widest text-[var(--text)] sm:text-2xl md:text-3xl"
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.5 }}
              className="mt-3 editorial-label text-[var(--text-muted)]"
            >
              Paris Menswear Atelier
            </motion.p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
