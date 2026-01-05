/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ocean: "#001B2E", // Biru sangat gelap (Premium)
        gold: "#C5A059",  // Emas untuk aksen
        coral: "#FF5F5F", // Sedikit aksen seafood
        pearl: "#F8F9FA",
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}