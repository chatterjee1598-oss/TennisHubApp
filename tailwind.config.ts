import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        court: {
          DEFAULT: "#2F6B3A",
          50: "#EAF3EC",
          100: "#CFE3D3",
          200: "#A6CCAD",
          300: "#7DB587",
          400: "#559E61",
          500: "#2F6B3A",
          600: "#275A31",
          700: "#1F4827",
          800: "#16361D",
          900: "#0D2313",
        },
        navy: {
          DEFAULT: "#0B1F3A",
          50: "#E6EAF1",
          100: "#C2CBDB",
          200: "#8C9CB8",
          300: "#566D95",
          400: "#2A456F",
          500: "#0B1F3A",
          600: "#091A30",
          700: "#071426",
          800: "#050E1B",
          900: "#020811",
        },
        gold: {
          DEFAULT: "#D4AF37",
          50: "#FBF5E1",
          100: "#F5E7B2",
          200: "#EBD17A",
          300: "#E2BB51",
          400: "#D4AF37",
          500: "#B8942A",
          600: "#957623",
          700: "#70591B",
          800: "#4C3C12",
          900: "#281F0A",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
