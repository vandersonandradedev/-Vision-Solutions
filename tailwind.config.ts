import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#0A0A0B",
        surface: {
          DEFAULT: "#111113",
          elevated: "#17171A",
          subtle: "#0E0E10",
        },
        ink: {
          DEFAULT: "#EDEDEF",
          secondary: "#A1A1AA",
          tertiary: "#71717A",
          muted: "#52525B",
        },
        accent: {
          DEFAULT: "#FF6A3D",
          hover: "#F25729",
        },
        status: {
          prod: "#10B981",
          beta: "#38BDF8",
          pilot: "#F59E0B",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-geist-sans)",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
        mono: [
          "var(--font-geist-mono)",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Consolas",
          "monospace",
        ],
        serif: ["var(--font-instrument-serif)", "Georgia", "serif"],
      },
      maxWidth: {
        editorial: "1240px",
      },
      borderRadius: {
        sm: "4px",
        DEFAULT: "6px",
        md: "8px",
        lg: "10px",
        xl: "14px",
        "2xl": "18px",
      },
      transitionTimingFunction: {
        system: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
