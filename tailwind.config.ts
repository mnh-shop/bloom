
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bloom: {
          gold: "#F8C9D4",
          pink: "#D47A9E",
          card: "#FFF7F5",
          charcoal: "#5D4E6D",
          cream: "#FFF8F0",
          accent: "#E0BBE4",
          text: "#5D4E6D",
          muted: "#9B8AA6",
          border: "#F0E6F0",
        },
      },
      fontFamily: {
        sans: ["Playfair Display", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
