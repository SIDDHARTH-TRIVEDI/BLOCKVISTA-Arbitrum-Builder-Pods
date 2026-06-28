import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
}

/** Small pill used as an eyebrow above section headings. */
export function Badge({ children, className, icon }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-300 backdrop-blur-md",
        className
      )}
    >
      {icon}
      {children}
    </span>
  );
}
