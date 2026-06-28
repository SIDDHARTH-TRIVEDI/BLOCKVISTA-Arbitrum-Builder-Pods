import type { Metadata } from "next";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { ConceptsGrid } from "@/components/concepts/ConceptsGrid";
import { BookOpen } from "lucide-react";

export const metadata: Metadata = {
  title: "Concepts",
  description:
    "Core Web3 concepts explained with visual comparison cards: Web2 vs Web3, Ethereum vs Bitcoin, Public vs Private Key, and Blockchain vs Database.",
};

/**
 * Page 2 — Concepts.
 * Each fundamental is presented as an interactive, expandable comparison card.
 */
export default function ConceptsPage() {
  return (
    <section className="px-6 pt-36 sm:pt-44">
      <div className="container">
        <SectionHeading
          eyebrow="Web3 Fundamentals"
          eyebrowIcon={<BookOpen className="h-3.5 w-3.5 text-arbitrum" />}
          title={
            <>
              The concepts behind{" "}
              <span className="text-gradient">the chain</span>
            </>
          }
          description="Four side-by-side comparisons that build the mental model you need for Web3. Tap a card to reveal its key takeaway."
        />

        <div className="mt-16">
          <ConceptsGrid />
        </div>

        <Reveal delay={0.15}>
          <p className="mx-auto mt-14 max-w-2xl text-center text-sm text-slate-500">
            These fundamentals power everything on this site — from the live
            prices to the block simulator you can try next.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
