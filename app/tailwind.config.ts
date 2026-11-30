import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        dp: {
          bg: "#0A0F1D",
          card: "#0F1626",
          option: "#121A2E",
          selected: "#12233F",
          border: "#24304B",
          borderStrong: "#2A3550",
          blue: "#4DB2FF",
          amber: "#F5B94A",
          teal: "#5EEAD4",
          red: "#FF8A8A",
          indigo: "#3B4BD8",
          primary: "#F2F5FB",
          body: "#C9D1E3",
          secondary: "#A7B2CC",
          muted: "#8F9BB5",
        },
        slate: {
          850: "#131b2e",
          900: "#0f172a",
          950: "#020617",
        },
        risk: {
          low: "#5EEAD4",
          moderate: "#F5B94A",
          high: "#FF8A8A",
          buffer: "#3B4BD8",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"],
      },
      borderRadius: {
        card: "14px",
        option: "10px",
        btn: "8px",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "ping-slow": "ping 2.5s cubic-bezier(0, 0, 0.2, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
