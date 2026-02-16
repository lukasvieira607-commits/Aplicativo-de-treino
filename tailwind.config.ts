import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#F8FAFC",
        foreground: "#1E293B",
        mutedForeground: "#64748B",
        primary: "#059669",
        secondary: "#F59E0B",
        card: "#FFFFFF"
      }
    }
  },
  plugins: []
};

export default config;
