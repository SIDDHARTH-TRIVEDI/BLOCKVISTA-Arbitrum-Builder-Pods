import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: { "2xl": "1280px" },
    },
    extend: {
      colors: {
        // Core brand palette for the Arbitrum / Layer 2 theme
        base: "#050816", // deep space background
        surface: "#0a0f1f",
        arbitrum: {
          DEFAULT: "#28a0f0", // Arbitrum blue
          dark: "#1b6fd1",
          light: "#5bb8ff",
        },
        ethereum: {
          DEFAULT: "#627eea", // Ethereum blue/violet
          dark: "#4459c4",
        },
        accent: {
          DEFAULT: "#9b6cff", // purple
          dark: "#6d3fff",
        },
        border: "rgba(148, 163, 184, 0.14)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(40, 160, 240, 0.55)",
        "glow-purple": "0 0 40px -10px rgba(155, 108, 255, 0.55)",
        card: "0 8px 40px -12px rgba(2, 6, 23, 0.8)",
      },
      backgroundImage: {
        "grid-faint":
          "linear-gradient(to right, rgba(148,163,184,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.06) 1px, transparent 1px)",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-22px)" },
        },
        "gradient-pan": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.8)", opacity: "0.6" },
          "100%": { transform: "scale(2.2)", opacity: "0" },
        },
        // Decorative floating blockchain cubes (GPU: transform only).
        "block-drift": {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": {
            transform:
              "translateY(var(--drift, -16px)) rotate(var(--rot, 3deg))",
          },
        },
        // Soft breathing glow for the Ethereum node / footer logo.
        breathe: {
          "0%, 100%": { opacity: "0.4", transform: "scale(1)" },
          "50%": { opacity: "0.85", transform: "scale(1.05)" },
        },
        // Gentle pulse for background radial glows (opacity only).
        "glow-pulse": {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "0.85" },
        },
        // Faint pulsing of background connection lines.
        "line-pulse": {
          "0%, 100%": { opacity: "0.05" },
          "50%": { opacity: "0.16" },
        },
        // Hover shine sweep across buttons.
        shine: {
          "0%": { transform: "translateX(-150%) skewX(-12deg)" },
          "100%": { transform: "translateX(260%) skewX(-12deg)" },
        },
        // Click ripple on buttons.
        ripple: {
          to: { transform: "scale(4)", opacity: "0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s ease-out forwards",
        float: "float 7s ease-in-out infinite",
        "gradient-pan": "gradient-pan 8s ease infinite",
        "spin-slow": "spin-slow 18s linear infinite",
        shimmer: "shimmer 1.8s infinite",
        "pulse-ring": "pulse-ring 2.4s cubic-bezier(0.4,0,0.6,1) infinite",
        breathe: "breathe 4.5s ease-in-out infinite",
        "glow-pulse": "glow-pulse 9s ease-in-out infinite",
        "line-pulse": "line-pulse 6s ease-in-out infinite",
        shine: "shine 0.85s ease-out",
        ripple: "ripple 0.6s ease-out forwards",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
