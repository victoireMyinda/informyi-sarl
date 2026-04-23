import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#00AEEF",
          dark: "#0F172A"
        }
      },
      boxShadow: { soft: "0 10px 30px rgba(15, 23, 42, 0.08)" }
    }
  },
  plugins: []
};

export default config;
