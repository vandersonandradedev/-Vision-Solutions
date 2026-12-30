import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#F4F4F1",
        surface: {
          DEFAULT: "#EAEAE5",
          elevated: "#FFFFFF",
          dark: "#111114",
        },
        ink: {
          DEFAULT: "#111114",
          secondary: "#52525B",
          muted: "#63636D",
        },
        steel: "#274060",
      },
      fontFamily: {
        display: [
          "var(--font-geist-sans)",
          "-apple-system",
          "BlinkMacSystemFont",
          "sans-serif",
        ],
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
      },
      maxWidth: {
        editorial: "1280px",
      },
      borderRadius: {
        sm: "4px",
        DEFAULT: "6px",
        md: "10px",
        lg: "14px",
        xl: "20px",
        "2xl": "26px",
      },
      transitionTimingFunction: {
        system: "cubic-bezier(0.23, 1, 0.32, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
