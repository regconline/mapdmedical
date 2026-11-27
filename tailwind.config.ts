import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1.25rem", lg: "2rem" }, screens: { "2xl": "1240px" } },
    extend: {
      colors: {
        brand: { blue: "#1565D8", "blue-dark": "#0F4FB0", cyan: "#3CC4F0", "cyan-dark": "#0E8FBF", navy: "#0B2E6B", ink: "#1F2A3D", light: "#F1F7FF", grey: "#F6F9FD" },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(11,46,107,0.04), 0 8px 24px -12px rgba(11,46,107,0.12)",
        lift: "0 2px 4px rgba(11,46,107,0.04), 0 18px 40px -16px rgba(21,101,216,0.28)",
      },
    },
  },
  plugins: [],
} satisfies Config;
