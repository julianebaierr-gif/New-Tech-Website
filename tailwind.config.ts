import type { Config } from "tailwindcss";

export default {
  content: ["./src/components/**/*.{ts,tsx}", "./src/app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#faf8f4",
        ink: "#1c1917",
        muted: "#57534e",
        line: "#e5ded2",
        rust: { DEFAULT: "#b4441a", dark: "#8a3412", soft: "#f6e7dd" },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "Consolas", "monospace"],
      },
      maxWidth: {
        page: "72rem",
        prose: "44rem",
      },
    },
  },
  plugins: [],
} satisfies Config;
