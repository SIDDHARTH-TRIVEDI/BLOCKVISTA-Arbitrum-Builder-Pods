"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Reusable Button primitive (shadcn/ui pattern) with project-specific
 * gradient + glass variants, a hover shine sweep, and a click ripple.
 */
const buttonVariants = cva(
  "group relative isolate inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-arbitrum/70 focus-visible:ring-offset-2 focus-visible:ring-offset-base disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-to-r from-arbitrum via-ethereum to-accent bg-[length:200%_auto] text-white shadow-glow hover:bg-[position:right_center] hover:shadow-[0_0_50px_-8px_rgba(99,126,234,0.7)]",
        secondary:
          "border border-white/10 bg-white/5 text-slate-100 backdrop-blur-md hover:border-arbitrum/50 hover:bg-white/10 hover:shadow-glow",
        ghost: "text-slate-300 hover:bg-white/5 hover:text-white",
        outline:
          "border border-arbitrum/40 text-arbitrum hover:bg-arbitrum/10 hover:text-arbitrum-light hover:shadow-glow",
      },
      size: {
        sm: "h-9 px-4",
        md: "h-11 px-6",
        lg: "h-13 px-8 text-base py-3.5",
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
    VariantProps<typeof buttonVariants> {}

interface Ripple {
  id: number;
  x: number;
  y: number;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, children, onClick, ...props }, ref) => {
    const reduced = useReducedMotion();
    const [ripples, setRipples] = React.useState<Ripple[]>([]);
    const idRef = React.useRef(0);

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (!reduced) {
        const rect = e.currentTarget.getBoundingClientRect();
        const id = idRef.current++;
        setRipples((r) => [
          ...r,
          { id, x: e.clientX - rect.left, y: e.clientY - rect.top },
        ]);
        // Clean up after the ripple animation finishes.
        window.setTimeout(
          () => setRipples((r) => r.filter((ripple) => ripple.id !== id)),
          600
        );
      }
      onClick?.(e);
    };

    return (
      <button
        ref={ref}
        onClick={handleClick}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      >
        {/* Hover shine sweep */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -translate-x-[160%] -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[420%]"
        />
        {/* Click ripples */}
        {ripples.map((r) => (
          <span
            key={r.id}
            aria-hidden
            className="pointer-events-none absolute h-6 w-6 -translate-x-1/2 -translate-y-1/2 animate-ripple rounded-full bg-white/30"
            style={{ left: r.x, top: r.y }}
          />
        ))}
        <span className="relative z-10 inline-flex items-center gap-2">
          {children}
        </span>
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
