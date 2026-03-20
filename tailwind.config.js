/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],

  theme: {
    extend: {
      colors: {
        primary: "#8b5cf6", // purple
        secondary: "#ec4899", // pink
      },
      backdropBlur: {
        xs: "2px",
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.1)",
      },
    },
  },

  plugins: [],
};