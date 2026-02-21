/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cute: {
          50: "#fffaf6",
          100: "#fff0f3",
          200: "#ffdce6",
          300: "#ffb3d0",
          400: "#ff85b3",
          500: "#ff5c8a",
          600: "#ff3b6b",
        },
        pastel: {
          pink: "#ffd5e5",
          peach: "#ffe7d6",
          lilac: "#efe0ff",
        },
      },
      fontFamily: {
        display: ['"Baloo 2"', "cursive"],
        accent: ["Pacifico", "cursive"],
      },
    },
  },
  plugins: [],
};
