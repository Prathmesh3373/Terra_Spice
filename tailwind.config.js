/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        charcoal: "#101611",
        ink: "#18211A",
        forest: "#263B2D",
        moss: "#52664C",
        gold: "#C5A05A",
        cream: "#F6F0E5",
        parchment: "#E8DDCA",
      },
      fontFamily: {
        display: ["Cormorant Garamond", "Georgia", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 24px 80px rgba(8, 12, 9, 0.28)",
        soft: "0 18px 50px rgba(16, 22, 17, 0.12)",
      },
    },
  },
  plugins: [],
};
