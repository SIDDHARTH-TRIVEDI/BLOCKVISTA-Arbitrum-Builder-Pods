/** Site-wide constants: author info, navigation, social links. */

export const SITE = {
  name: "BLOCKVISTA",
  tagline: "Visualizing the Future of Web3",
  description:
    "BLOCKVISTA — Visualizing the Future of Web3. Explore Arbitrum & Layer 2, compare Web3 fundamentals, track live crypto prices, and mine your own blocks in an interactive blockchain laboratory.",
  url: "https://blockvista.vercel.app",
  // 👇 Personal / submission details.
  author: "Siddharth Trivedi",
  college: "LDRP Institute of Technology & Research (LDRP-ITR)",
  batch: "Arbitrum Builder Pods",
  github: "https://github.com/SIDDHARTH-TRIVEDI",
  linkedin: "https://www.linkedin.com/in/siddharth-trivedi-33177831b",
} as const;

export interface NavLink {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Concepts", href: "/concepts" },
  { label: "Live Prices", href: "/prices" },
  { label: "Simulator", href: "/simulator" },
];
