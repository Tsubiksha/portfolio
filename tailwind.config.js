/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B1120",
        surface: "#111827",
        muted: "#94A3B8",
        primary: "#6366F1",
        secondary: "#22D3EE"
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Space Grotesk", "sans-serif"]
      },
      boxShadow: {
        glow: "0 24px 90px rgba(34, 211, 238, 0.16)"
      }
    }
  },
  plugins: []
};
