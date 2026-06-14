/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        "brand-orange":      "#F5520C",
        "brand-orange-glow": "#FF6B35",
        "surface-black":     "#0A0A0A",
        "surface-deep":      "#111111",
        "surface-muted":     "#1A1A1A",
        "text-white":        "#F7F7F7",
        "text-dim":          "#8A8A8A",
      },
      fontFamily: {
        display: ["Syne", "sans-serif"],
        body:    ["DM Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
};
