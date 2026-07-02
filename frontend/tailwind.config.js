/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#07080c",
        panel: "#11131a",
        line: "#262a35",
        accent: "#e11d48",
        teal: "#14b8a6"
      },
      boxShadow: {
        glow: "0 0 32px rgba(225, 29, 72, 0.28)"
      }
    }
  },
  plugins: []
};
