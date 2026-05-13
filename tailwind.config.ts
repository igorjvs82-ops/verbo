import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#11100e",
        washed: "#191816",
        bone: "#eee7dc",
        sand: "#b59d7f",
        graphite: "#2c2c2b",
        ash: "#77736d",
        rust: "#9b2f26",
      },
      fontFamily: {
        sans: ["Arial", "Helvetica", "sans-serif"],
        display: ["Impact", "Arial Narrow", "Arial", "sans-serif"],
      },
      letterSpacing: {
        manifesto: "-0.055em",
        wideplus: "0.22em",
      },
      boxShadow: {
        hard: "12px 12px 0 0 rgba(155,47,38,0.9)",
      },
    },
  },
  plugins: [],
};

export default config;
