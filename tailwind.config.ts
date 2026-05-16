import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        lagoon: {
          ink: "#050b0a",
          deep: "#071614",
          moss: "#526d3f",
          glow: "#b7f06a",
          reed: "#d8e7c3"
        },
        mist: "#eef8df"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "ui-sans-serif", "system-ui"],
        display: ["var(--font-playfair)", "Playfair Display", "serif"]
      },
      boxShadow: {
        glass: "0 24px 80px rgba(1, 17, 13, 0.36)",
        glow: "0 0 50px rgba(183, 240, 106, 0.28)"
      },
      backgroundImage: {
        "radial-lagoon":
          "radial-gradient(circle at 50% 65%, rgba(183,240,106,0.2), transparent 34%), radial-gradient(circle at 15% 20%, rgba(216,231,195,0.12), transparent 26%)"
      }
    }
  },
  plugins: []
};

export default config;
