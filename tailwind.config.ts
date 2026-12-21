import type { Config } from "tailwindcss";

export default {
  content: ["./src/components/**/*.{ts,tsx}", "./src/app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        page: "#f0f2f5",
        ink: "#222222",
        muted: "#666666",
        line: "#e3e5e8",
        brand: { DEFAULT: "#1e73be", dark: "#155a96", soft: "#eaf3fb" },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Segoe UI", "Helvetica Neue", "Arial", "sans-serif"],
        mono: ["var(--font-mono)", "Consolas", "monospace"],
      },
      maxWidth: {
        site: "1180px",
      },
    },
  },
  plugins: [],
} satisfies Config;
