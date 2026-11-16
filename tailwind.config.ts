import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "rgb(var(--paper) / <alpha-value>)",
        raised: "rgb(var(--raised) / <alpha-value>)",
        sand: "rgb(var(--sand) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        soft: "rgb(var(--ink-soft) / <alpha-value>)",
        faint: "rgb(var(--ink-faint) / <alpha-value>)",
        rule: "rgb(var(--rule) / <alpha-value>)",
        forest: "rgb(var(--forest) / <alpha-value>)",
        onforest: "rgb(var(--on-forest) / <alpha-value>)",
        clay: "rgb(var(--clay) / <alpha-value>)",
        bronze: "rgb(var(--bronze) / <alpha-value>)",
        amber: "rgb(var(--amber) / <alpha-value>)",
        moss: "rgb(var(--moss) / <alpha-value>)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: { shell: "1320px", prose: "62ch" },
      borderRadius: { pill: "999px" },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        luxe: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
