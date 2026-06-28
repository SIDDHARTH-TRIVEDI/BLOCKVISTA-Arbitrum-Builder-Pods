"use client";

import { Reveal } from "@/components/shared/Reveal";
import { ComparisonCard } from "./ComparisonCard";
import { CONCEPTS } from "./concepts-data";

/**
 * Client-side grid of comparison cards. Lives in a client module so the
 * Lucide icon components inside CONCEPTS never cross the server→client
 * serialization boundary.
 */
export function ConceptsGrid() {
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {CONCEPTS.map((concept, i) => (
        <Reveal key={concept.id} delay={(i % 2) * 0.1}>
          <ComparisonCard concept={concept} />
        </Reveal>
      ))}
    </div>
  );
}
