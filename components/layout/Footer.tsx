import { SITE } from "@/lib/constants";
import { Github, Linkedin, Heart, GraduationCap, Boxes } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/shared/Logo";
import { cn } from "@/lib/utils";

/** Thin gradient divider used between footer sections. */
function Divider() {
  return (
    <div className="mx-auto h-px w-full max-w-3xl bg-gradient-to-r from-transparent via-white/15 to-transparent" />
  );
}

// Deterministic decorative particles drifting behind the footer.
const PARTICLES = [
  { left: "8%", top: "30%", size: 4, delay: "0s", kind: "float" },
  { left: "18%", top: "70%", size: 3, delay: "1.2s", kind: "breathe" },
  { left: "30%", top: "20%", size: 5, delay: "0.6s", kind: "float" },
  { left: "44%", top: "60%", size: 3, delay: "2s", kind: "breathe" },
  { left: "56%", top: "28%", size: 4, delay: "1.5s", kind: "float" },
  { left: "67%", top: "72%", size: 3, delay: "0.3s", kind: "breathe" },
  { left: "78%", top: "36%", size: 5, delay: "2.4s", kind: "float" },
  { left: "88%", top: "64%", size: 3, delay: "1s", kind: "breathe" },
  { left: "12%", top: "50%", size: 3, delay: "3s", kind: "breathe" },
  { left: "92%", top: "24%", size: 4, delay: "0.9s", kind: "float" },
] as const;

/** Soft drifting particles rendered behind the footer content. */
function FooterParticles() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className={cn(
            "absolute rounded-full bg-arbitrum/40",
            p.kind === "float" ? "animate-float" : "animate-breathe"
          )}
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            animationDelay: p.delay,
          }}
        />
      ))}
    </div>
  );
}

/** Centered, professional footer with brand, credits and social links. */
export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-white/10 bg-base/40">
      {/* Subtle top glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-arbitrum/60 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-32 w-[36rem] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-arbitrum/10 blur-[90px]"
      />

      {/* Drifting particles behind the footer */}
      <FooterParticles />

      <div className="container relative flex flex-col items-center gap-8 py-14 text-center">
        {/* Brand */}
        <div className="flex flex-col items-center gap-3">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="relative inline-flex">
              {/* Soft breathing glow behind the logo */}
              <span
                aria-hidden
                className="absolute inset-0 -z-10 animate-breathe rounded-full bg-arbitrum/40 blur-lg"
              />
              <Logo className="h-9 w-9" />
            </span>
            <span className="text-2xl font-extrabold uppercase tracking-[0.18em] text-gradient">
              {SITE.name}
            </span>
          </Link>
          <p className="text-sm text-slate-400">{SITE.tagline}</p>
        </div>

        <Divider />

        {/* Credits */}
        <div className="flex flex-col items-center gap-2 text-sm">
          <p className="text-slate-300">
            Built by{" "}
            <span className="font-semibold text-white">{SITE.author}</span>
          </p>
          <p className="flex items-center gap-1.5 text-slate-400">
            <GraduationCap className="h-4 w-4 text-arbitrum" />
            {SITE.college}
          </p>
          <p className="flex items-center gap-1.5 text-slate-400">
            <Boxes className="h-4 w-4 text-accent" />
            {SITE.batch}
          </p>
        </div>

        <Divider />

        {/* Social links */}
        <div className="flex items-center gap-4">
          <Link
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="group flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-300 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-arbitrum/50 hover:text-white hover:shadow-glow"
          >
            <Github className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
          </Link>
          <Link
            href={SITE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="group flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-300 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-ethereum/50 hover:text-white hover:shadow-[0_0_40px_-10px_rgba(98,126,234,0.7)]"
          >
            <Linkedin className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
          </Link>
        </div>

        <Divider />

        {/* Bottom section */}
        <div className="flex flex-col items-center gap-2 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All Rights Reserved.
          </p>
          <p className="flex flex-wrap items-center justify-center gap-1.5">
            Built with
            <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" />
            using Next.js, TypeScript, Tailwind CSS &amp; Web3 Technologies.
          </p>
        </div>
      </div>
    </footer>
  );
}
