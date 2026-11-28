"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { damping: 28, stiffness: 360, mass: 0.4 });
  const springY = useSpring(mouseY, { damping: 28, stiffness: 360, mass: 0.4 });

  useEffect(() => {
    const isDesktopPointer =
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!isDesktopPointer) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        'a, button, [role="button"], input, select, textarea, [data-cursor]'
      ) as HTMLElement | null;

      if (interactive) {
        setIsHovering(true);
        setCursorLabel(interactive.getAttribute("data-cursor"));
      } else {
        setIsHovering(false);
        setCursorLabel(null);
      }
    };

    const onLeave = () => setIsVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [isVisible, mouseX, mouseY]);

  if (!enabled || !isVisible) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: springX,
        y: springY,
      }}
      animate={{
        width: cursorLabel ? 72 : isHovering ? 42 : 14,
        height: cursorLabel ? 72 : isHovering ? 42 : 14,
        marginLeft: cursorLabel ? -36 : isHovering ? -21 : -7,
        marginTop: cursorLabel ? -36 : isHovering ? -21 : -7,
      }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed left-0 top-0 z-[120] hidden items-center justify-center rounded-full border border-[var(--accent)]/80 bg-[var(--accent)]/10 backdrop-blur-[1px] lg:flex"
    >
      {cursorLabel ? (
        <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-[var(--accent)]">
          {cursorLabel}
        </span>
      ) : null}
    </motion.div>
  );
}
