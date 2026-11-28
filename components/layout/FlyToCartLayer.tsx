"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useMaisonStore, type FlyCartAnimation } from "@/store/useStore";

function FlyingItem({ item }: { item: FlyCartAnimation }) {
  const removeFlyAnimation = useMaisonStore((s) => s.removeFlyAnimation);
  const triggerCartBounce = useMaisonStore((s) => s.triggerCartBounce);
  const [target, setTarget] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const cartBtn = document.getElementById("nav-cart-btn");
    if (cartBtn) {
      const rect = cartBtn.getBoundingClientRect();
      setTarget({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      });
    } else {
      setTarget({
        x: window.innerWidth - 64,
        y: 44,
      });
    }
  }, []);

  if (!target) return null;

  const startSize = Math.min(Math.max(item.origin.width * 0.48, 56), 96);
  const startX = item.origin.left + item.origin.width / 2 - startSize / 2;
  const startY = item.origin.top + item.origin.height / 2 - startSize / 2;
  const endSize = 24;
  const endX = target.x - endSize / 2;
  const endY = target.y - endSize / 2;

  // Parabolic arc midpoint lifted upward for silky natural motion, clamped safely for mobile
  const midX = (startX + endX) / 2;
  const midY = Math.max(16, Math.min(startY, endY) - 65);

  return (
    <motion.div
      initial={{
        x: startX,
        y: startY,
        width: startSize,
        height: startSize,
        scale: 1,
        opacity: 0.96,
        rotate: 0,
      }}
      animate={{
        x: [startX, midX, endX],
        y: [startY, midY, endY],
        scale: [1, 0.72, 0.28],
        opacity: [0.96, 0.95, 0.2],
        rotate: [0, -8, 12],
      }}
      transition={{
        duration: 0.64,
        ease: [0.22, 1, 0.36, 1],
        times: [0, 0.45, 1],
      }}
      onAnimationComplete={() => {
        triggerCartBounce();
        removeFlyAnimation(item.id);
      }}
      className="pointer-events-none fixed left-0 top-0 z-[110] overflow-hidden rounded-[22px] border-2 border-white/80 bg-[var(--surface)] shadow-xl"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={item.image}
        alt=""
        className="h-full w-full object-cover"
      />
    </motion.div>
  );
}

export function FlyToCartLayer() {
  const flyAnimations = useMaisonStore((s) => s.flyAnimations);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[110]">
      {flyAnimations.map((item) => (
        <FlyingItem key={item.id} item={item} />
      ))}
    </div>
  );
}
