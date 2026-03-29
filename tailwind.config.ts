import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      animation: {
        "mesh-shift": "meshShift 8s ease-in-out infinite alternate",
        "mesh-shift-2": "meshShift2 12s ease-in-out infinite alternate",
        "mesh-shift-3": "meshShift3 10s ease-in-out infinite alternate",
        shimmer: "shimmer 3s linear infinite",
        "fade-up": "fadeUp 0.6s ease forwards",
      },
      keyframes: {
        meshShift: {
          "0%": { transform: "translate(0%, 0%) scale(1)" },
          "50%": { transform: "translate(5%, -8%) scale(1.1)" },
          "100%": { transform: "translate(-5%, 5%) scale(0.95)" },
        },
        meshShift2: {
          "0%": { transform: "translate(0%, 0%) scale(1)" },
          "50%": { transform: "translate(-8%, 5%) scale(1.05)" },
          "100%": { transform: "translate(8%, -5%) scale(1.1)" },
        },
        meshShift3: {
          "0%": { transform: "translate(0%, 0%) scale(1.05)" },
          "50%": { transform: "translate(4%, 8%) scale(0.95)" },
          "100%": { transform: "translate(-4%, -4%) scale(1.1)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      gridTemplateColumns: {
        bento: "repeat(4, 1fr)",
        "bento-sm": "repeat(2, 1fr)",
      },
    },
  },
  plugins: [],
};

export default config;
