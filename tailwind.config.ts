import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        teal: {
          brand: "var(--color-primary-teal)",
          dark: "var(--color-primary-teal-dark)",
          light: "var(--color-primary-teal-light)",
        },
        navy: {
          brand: "var(--color-deep-navy)",
          soft: "var(--color-deep-navy-soft)",
          deep: "var(--color-deep-navy-deep)",
        },
        mint: {
          brand: "var(--color-secondary-mint)",
          soft: "var(--color-secondary-mint-soft)",
        },
        surface: {
          bg: "var(--color-background)",
          card: "var(--color-surface)",
          elevated: "var(--color-surface-elevated)",
          border: "var(--color-border)",
        },
        ink: {
          primary: "var(--color-ink-primary)",
          muted: "var(--color-muted-grey)",
          subtle: "var(--color-subtle-grey)",
        },
      },
      fontFamily: {
        display: ["var(--font-manrope)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(32, 45, 75, 0.04), 0 8px 24px -12px rgba(32, 45, 75, 0.08)",
        card: "0 2px 6px rgba(32, 45, 75, 0.04), 0 18px 40px -20px rgba(32, 45, 75, 0.14)",
        glow: "0 12px 32px -12px rgba(59, 129, 124, 0.35)",
      },
      backgroundImage: {
        "grid-subtle":
          "linear-gradient(to right, rgba(32, 45, 75, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(32, 45, 75, 0.04) 1px, transparent 1px)",
        "teal-navy":
          "linear-gradient(135deg, #202D4B 0%, #244058 55%, #3B817C 100%)",
      },
      backgroundSize: {
        "grid-sm": "32px 32px",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-soft": "pulse-soft 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
