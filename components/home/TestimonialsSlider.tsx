"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { TESTIMONIALS } from "@/data/editorial";

export function TestimonialsSlider() {
  const [index, setIndex] = useState(0);

  const prev = () =>
    setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);

  const item = TESTIMONIALS[index];

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-16 md:px-8 md:py-24">
      <div className="clay-card mx-auto max-w-4xl p-6 text-center sm:p-10 md:p-14">
        <span className="clay-inset inline-block rounded-full px-4 py-1.5 editorial-label text-[var(--text-muted)]">
          Collectors & Press
        </span>

        <div className="mt-8 min-h-[190px] md:min-h-[160px]">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={item.author}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6"
            >
              <p className="font-display text-xl font-bold leading-snug tracking-tight text-[var(--text)] sm:text-2xl md:text-3xl">
                “{item.quote}”
              </p>
              <footer>
                <p className="editorial-label text-[var(--text)]">
                  {item.author}
                </p>
                <p className="mt-1.5 text-xs font-medium text-[var(--text-muted)]">
                  {item.role} — {item.location}
                </p>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center justify-center gap-5">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className="clay-pill flex h-11 w-11 cursor-pointer items-center justify-center text-[var(--text)] transition-transform hover:-translate-y-0.5"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <div className="clay-inset flex items-center gap-2 rounded-full px-3 py-2">
            {TESTIMONIALS.map((t, idx) => (
              <button
                key={t.author}
                type="button"
                onClick={() => setIndex(idx)}
                aria-label={`View quote from ${t.author}`}
                className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                  idx === index
                    ? "w-8 bg-[var(--text)]"
                    : "w-2 bg-[var(--text-faint)]"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className="clay-pill flex h-11 w-11 cursor-pointer items-center justify-center text-[var(--text)] transition-transform hover:-translate-y-0.5"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
