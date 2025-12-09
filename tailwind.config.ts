// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/sections/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "20px",
        lg: "80px",
        "2xl": "0px",
      },
      screens: {
        sm: "375px",
        md: "768px",
        lg: "1200px",
        "2xl": "1536px",
      },
    },
    screens: {
      sm: "375px",
      md: "768px",
      lg: "1200px",
      "2xl": "1536px",
    },
    extend: {
      fontFamily: {
        regular: ["Regular"],
        medium: ["Medium"],
        semibold: ["SemiBold"],
        bold: ["Bold"],
      },
      colors: {
        primary: "#0071e3",
        dark: {
          100: "#86868b",
          200: "#2e2e30",
        },
        light: {
          100: "#adb5bd",
        },
        black: "#000000",
        neutral: {
          800: "#1f2937",
        },
        white: "#ffffff",
      },
    },
  },
  plugins: [],
};

export default config;