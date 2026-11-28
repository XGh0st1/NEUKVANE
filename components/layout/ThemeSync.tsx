"use client";

import { useEffect } from "react";
import { useMaisonStore } from "@/store/useStore";

export function ThemeSync() {
  const theme = useMaisonStore((s) => s.theme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return null;
}
