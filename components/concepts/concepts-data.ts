import {
  Globe,
  Boxes,
  Gem,
  Bitcoin,
  KeyRound,
  Lock,
  Database,
  Link2,
  type LucideIcon,
} from "lucide-react";

export interface ConceptSide {
  label: string;
  icon: LucideIcon;
  tagline: string;
  /** Short, scannable bullet points (always visible). */
  points: string[];
  /**
   * Full Tailwind text-color class for this side, applied to BOTH the icon
   * and the heading so they always match. Written as a complete literal
   * string so Tailwind's content scanner generates the class.
   */
  accentColor: string;
}

export interface Concept {
  id: string;
  title: string;
  summary: string;
  left: ConceptSide;
  right: ConceptSide;
  /** Longer "deep dive" paragraph revealed when the card is expanded. */
  takeaway: string;
}

/** Four core Web3 comparisons, written in plain language. */
export const CONCEPTS: Concept[] = [
  {
    id: "web2-web3",
    title: "Web2 vs Web3",
    summary: "Who actually owns your data, identity and money online?",
    left: {
      label: "Web2",
      icon: Globe,
      tagline: "The platform-owned internet",
      accentColor: "text-blue-400",
      points: [
        "Companies own your data and accounts",
        "Login with email + password they control",
        "Servers can censor, ban or go offline",
        "You rent your presence on their platform",
      ],
    },
    right: {
      label: "Web3",
      icon: Boxes,
      tagline: "The user-owned internet",
      accentColor: "text-cyan-400",
      points: [
        "You own your data, assets and identity",
        "Login with a self-custodied wallet",
        "Runs on decentralized networks, hard to censor",
        "Value and ownership are portable across apps",
      ],
    },
    takeaway:
      "Web2 made the internet interactive but centralized power in a few platforms. Web3 shifts ownership back to users with wallets, tokens and open networks — you carry your identity and assets with you instead of renting them.",
  },
  {
    id: "eth-btc",
    title: "Ethereum vs Bitcoin",
    summary: "Both are blockchains — but they were built for different jobs.",
    left: {
      label: "Bitcoin",
      icon: Bitcoin,
      tagline: "Digital gold & sound money",
      accentColor: "text-yellow-400",
      points: [
        "Purpose: a peer-to-peer store of value",
        "Hard-capped supply of 21 million BTC",
        "Intentionally simple scripting",
        "Optimised for security and scarcity",
      ],
    },
    right: {
      label: "Ethereum",
      icon: Gem,
      tagline: "A world computer for apps",
      accentColor: "text-violet-400",
      points: [
        "Purpose: programmable smart contracts",
        "No fixed cap; issuance can be net-deflationary",
        "Turing-complete EVM runs full apps",
        "Powers DeFi, NFTs, DAOs and L2s like Arbitrum",
      ],
    },
    takeaway:
      "Bitcoin is money — a deliberately minimal, ultra-secure ledger for storing value. Ethereum is a platform — a programmable blockchain where developers deploy applications. Arbitrum extends Ethereum's programmability while keeping its security.",
  },
  {
    id: "keys",
    title: "Public Key vs Private Key",
    summary: "The two halves of a crypto wallet — share one, guard the other.",
    left: {
      label: "Public Key",
      icon: KeyRound,
      tagline: "Your shareable address",
      accentColor: "text-sky-400",
      points: [
        "Like an email address or account number",
        "Safe to share — it's how people pay you",
        "Used to verify your signatures",
        "Derived from the private key (one-way)",
      ],
    },
    right: {
      label: "Private Key",
      icon: Lock,
      tagline: "Your secret signature",
      accentColor: "text-purple-400",
      points: [
        "Like the password to your vault",
        "NEVER share it — it controls your funds",
        "Used to sign and authorise transactions",
        "Lose it and access is gone forever",
      ],
    },
    takeaway:
      "A public key is your address others use to send you assets; the private key proves ownership and signs transactions. The maxim 'not your keys, not your coins' exists because whoever holds the private key controls the funds — full stop.",
  },
  {
    id: "blockchain-db",
    title: "Blockchain vs Traditional Database",
    summary: "Trustless and shared, or fast and controlled?",
    left: {
      label: "Traditional Database",
      icon: Database,
      tagline: "Central authority, full control",
      accentColor: "text-indigo-400",
      points: [
        "One owner can edit or delete any record",
        "Very fast reads and writes",
        "Trust is placed in the operator",
        "Private and permissioned by default",
      ],
    },
    right: {
      label: "Blockchain",
      icon: Link2,
      tagline: "Shared ledger, no single owner",
      accentColor: "text-cyan-400",
      points: [
        "Append-only — records can't be quietly changed",
        "Replicated across many independent nodes",
        "Trust comes from cryptography, not a company",
        "Transparent and verifiable by anyone",
      ],
    },
    takeaway:
      "A traditional database is fast and efficient but requires trusting whoever runs it. A blockchain trades some speed for immutability and decentralization — no single party can rewrite history, which is exactly what makes digital money and ownership possible.",
  },
];
