import { Hero } from "@/components/home/Hero";
import { ProblemSection } from "@/components/home/ProblemSection";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Benefits } from "@/components/home/Benefits";
import { Architecture } from "@/components/home/Architecture";
import { CTA } from "@/components/home/CTA";

/**
 * Page 1 — Home / Landing.
 * Theme: "Arbitrum / Layer 2 overview". Walks through the scaling problem,
 * how Arbitrum solves it, its benefits, and the layered architecture.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <ProblemSection />
      <HowItWorks />
      <Benefits />
      <Architecture />
      <CTA />
    </>
  );
}
