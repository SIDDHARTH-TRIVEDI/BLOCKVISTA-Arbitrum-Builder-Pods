import { PageTransition } from "@/components/layout/PageTransition";
import type { ReactNode } from "react";

/**
 * template.tsx re-mounts on every navigation (unlike layout.tsx), giving us
 * a clean enter animation per route via PageTransition.
 */
export default function Template({ children }: { children: ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
