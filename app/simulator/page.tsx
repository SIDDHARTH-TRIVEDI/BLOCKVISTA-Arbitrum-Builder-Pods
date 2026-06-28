import type { Metadata } from "next";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { Simulator } from "@/components/simulator/Simulator";
import { ConceptExplainers } from "@/components/simulator/ConceptExplainers";
import { Boxes } from "lucide-react";

export const metadata: Metadata = {
  title: "Block Simulator",
  description:
    "An interactive blockchain mining simulator using real SHA-256 hashing. Mine blocks with proof-of-work, then tamper with one to watch the chain break — immutability in action.",
};

/**
 * Page 4 — Blockchain Simulator.
 * Real SHA-256 proof-of-work mining with a live, tamper-evident chain.
 */
export default function SimulatorPage() {
  return (
    <section className="px-6 pt-36 sm:pt-44">
      <div className="container">
        <SectionHeading
          eyebrow="Hands-on"
          eyebrowIcon={<Boxes className="h-3.5 w-3.5 text-arbitrum" />}
          title={
            <>
              Mine your own <span className="text-gradient">blockchain</span>
            </>
          }
          description="Real SHA-256 hashing, real proof-of-work. Mine each block until its hash hits the difficulty target, then edit an earlier block and watch immutability defend the chain."
        />

        <div className="mt-14">
          <Simulator />
        </div>

        {/* Explainers */}
        <Reveal className="mt-20">
          <h2 className="text-center text-2xl font-bold text-white">
            The four ideas you just experienced
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-center text-sm text-slate-400">
            Everything in the simulator above maps to how real blockchains stay
            secure and tamper-evident.
          </p>
        </Reveal>
        <div className="mt-10">
          <ConceptExplainers />
        </div>
      </div>
    </section>
  );
}
