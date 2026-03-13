/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FDFBF7",
        charcoal: "#1F2937",
        amber: {
          500: "#F59E0B",
          600: "#D97706"
        },
        forest: {
          700: "#15803D",
          800: "#166534"
        }
      }
    },
  },
  plugins: [],
}
