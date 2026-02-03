/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        accent: "#FF9900",
        dark: "#252F3E",
        background: "#F7F9FB"
      }
    }
  },
  plugins: []
};
