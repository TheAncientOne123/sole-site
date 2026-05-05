import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sole: {
          pink: "#E91E8C",
          "pink-light": "#FDE8F4",
          "pink-dark": "#C0157A",
          "pink-muted": "#F9C7E8",
          dark: "#1A1A1A",
          gray: "#6B7280",
        },
      },
      fontFamily: {
        playfair: ["var(--font-playfair)", "Georgia", "serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
      backgroundImage: {
        "sole-gradient": "linear-gradient(135deg, #FDE8F4 0%, #ffffff 50%, #FDE8F4 100%)",
        "hero-gradient": "linear-gradient(160deg, #E91E8C 0%, #C0157A 40%, #8B0057 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
