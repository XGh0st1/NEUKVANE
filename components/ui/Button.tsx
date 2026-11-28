"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-[11px] font-semibold uppercase tracking-[0.12em] transition-all duration-300 disabled:pointer-events-none disabled:opacity-40 cursor-pointer active:scale-[0.98]",
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--accent)] text-[var(--accent-contrast)] shadow-[var(--clay-pill-dark)] hover:-translate-y-0.5",
        outline:
          "bg-[var(--surface)] text-[var(--text)] border border-[var(--border)] shadow-[var(--clay-shadow-sm)] hover:-translate-y-0.5",
        ghost:
          "bg-transparent text-[var(--text)] hover:bg-[var(--surface)] hover:shadow-[var(--clay-shadow-sm)]",
        ivory:
          "bg-[var(--text)] text-[var(--bg)] shadow-[var(--clay-pill-dark)] hover:-translate-y-0.5",
      },
      size: {
        sm: "h-9 px-5",
        md: "h-11 px-7",
        lg: "h-13 px-9",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
