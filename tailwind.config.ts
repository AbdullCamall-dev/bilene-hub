import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ocean: "#0B3C5D",
        turquoise: {
          DEFAULT: "#2EC4B6",
          light: "#48CAE4",
        },
        sand: "#F4EBD0",
        warm: "#FAF7F2",
        tropical: "#1B7A43",
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "sans-serif"],
        heading: ["var(--font-playfair)", "serif"],
      },
    },
  },
};

export default config;
