import type { Config } from "tailwindcss";

// Palette + tokens straight from PRD Section 4. One accent (gold) only.
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#0A1628",      // headers, primary text, primary buttons, tab bar
        background: "#FAF8F5", // warm off-white app background
        surface: "#FFFFFF",    // cards, elevated components
        gold: "#D4A574",       // the one accent — CTAs, active states, highlights
        muted: "#6B7280",      // secondary text, timestamps, metadata
        border: "#E5E7EB",     // card borders, dividers
        success: "#10B981",    // extraction success, completed states
      },
      borderRadius: {
        "2xl": "1rem",
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "SF Pro Display",
          "Segoe UI",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
