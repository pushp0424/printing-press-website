import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./lib/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { ink: { 950: "#071323", 900: "#0a1d33", 800: "#102b4a", 700: "#173a63" }, gold: { 500: "#d5a642", 400: "#e8c46a", 300: "#f3dc9a" } }, boxShadow: { glow: "0 20px 80px rgba(213, 166, 66, 0.18)" }, fontFamily: { sans: ["var(--font-inter)", "system-ui", "sans-serif"] } } },
  plugins: []
};
export default config;
