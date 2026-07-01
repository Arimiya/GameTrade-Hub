import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        night: "#030816",
        panel: "#071326",
        line: "rgba(96, 165, 250, 0.18)",
        neon: "#2563eb",
        violet: "#7c3aed",
        cyan: "#22d3ee",
        mint: "#10b981",
        amber: "#f59e0b",
        danger: "#ef4444"
      },
      boxShadow: {
        glow: "0 0 36px rgba(37, 99, 235, 0.25)"
      }
    }
  },
  plugins: []
};

export default config;
