import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#131313",
        foreground: "#e5e2e1",
        primary: "#adc6ff",
        "primary-container": "#4b8eff",
        secondary: "#ecffe3",
        "secondary-container": "#13ff43",
        tertiary: "#ffb595",
        surface: "#131313",
        "on-surface": "#e5e2e1",
        "on-surface-variant": "#c1c6d7",
        "surface-container": "#201f1f",
        "surface-container-low": "#1c1b1b",
        "surface-container-lowest": "#0e0e0e",
        "surface-container-high": "#2a2a2a",
        "surface-container-highest": "#353534",
        "surface-bright": "#393939",
        "outline-variant": "#414755",
        outline: "#8b90a0",
        "on-primary": "#002e69",
        error: "#ffb4ab",
      },
      fontFamily: {
        headline: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
        label: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        DEFAULT: "0.125rem",
        lg: "0.25rem",
        xl: "0.5rem",
        "2xl": "0.75rem",
      },
      boxShadow: {
        glow: "0 40px 40px rgba(173,198,255,0.06)",
        nav: "0 40px 40px rgba(173,198,255,0.06)",
      },
    },
  },
  plugins: [],
};
export default config;
