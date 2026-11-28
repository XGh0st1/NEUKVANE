"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { BRAND_STORY_CHAPTERS } from "@/data/editorial";

gsap.registerPlugin(ScrollTrigger);

export function BrandStorySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeChapter, setActiveChapter] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".story-chapter-card");
        cards.forEach((card, index) => {
          ScrollTrigger.create({
            trigger: card,
            start: "top center",
            end: "bottom center",
            onEnter: () => setActiveChapter(index),
            onEnterBack: () => setActiveChapter(index),
          });

          const img = card.querySelector(".story-parallax-img");
          if (img) {
            gsap.fromTo(
              img,
              { yPercent: -6 },
              {
                yPercent: 6,
                ease: "none",
                scrollTrigger: {
                  trigger: card,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              }
            );
          }
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const current = BRAND_STORY_CHAPTERS[activeChapter] ?? BRAND_STORY_CHAPTERS[0];

  return (
    <section
      ref={sectionRef}
      className="relative mx-auto max-w-[1440px] px-4 py-16 md:px-8 md:py-24"
    >
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Sticky Clay Narrative Card — contained cleanly inside grid column */}
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <div className="clay-card space-y-7 p-8 md:p-10">
            <div>
              <span className="clay-inset inline-block rounded-full px-4 py-1.5 editorial-label text-[var(--text-muted)]">
                The Atelier
              </span>
              <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.05] tracking-tight md:text-4xl">
                {current.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)] md:text-base">
                {current.body}
              </p>
            </div>

            {/* Chapter Pills */}
            <div className="space-y-2.5">
              {BRAND_STORY_CHAPTERS.map((chap, idx) => (
                <div
                  key={chap.index}
                  className={`flex items-center gap-3 rounded-2xl px-4 py-3 transition-all duration-300 ${
                    idx === activeChapter
                      ? "clay-card-sm opacity-100"
                      : "clay-inset opacity-55"
                  }`}
                >
                  <span className="font-display text-sm font-extrabold text-[var(--text)]">
                    {chap.index}
                  </span>
                  <span className="editorial-label text-[var(--text-muted)]">
                    {chap.eyebrow}
                  </span>
                </div>
              ))}
            </div>

            <Link href="/about" className="clay-btn-primary h-11 px-6">
              Read Maison Chronicle
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Scrolling Clay Imagery Column */}
        <div className="space-y-10 lg:col-span-7 lg:space-y-14">
          {BRAND_STORY_CHAPTERS.map((chap) => (
            <figure
              key={chap.index}
              className="story-chapter-card clay-card p-4"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-[var(--bg-2)]">
                <Image
                  src={chap.image}
                  alt={chap.caption}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="story-parallax-img scale-110 object-cover"
                />
              </div>
              <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 px-2 pb-1 text-xs text-[var(--text-muted)]">
                <span className="clay-pill px-3 py-1 editorial-label text-[var(--text)]">
                  Chapter {chap.index} — {chap.eyebrow}
                </span>
                <span className="font-medium">{chap.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
