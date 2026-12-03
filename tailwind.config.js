/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#060814",
        coal: "#0C1022",
        bone: "#EEF1FF",
        // Electric blue — Chuks Designs' signature colour.
        sun: "rgb(var(--sun) / <alpha-value>)",
        violet: "#8B5CFF",
        teal: "#22D3C5",
        mint: "#5EEAD4",
        ruby: "#FF5470",
        amber: "#FFB454",
      },
      fontFamily: {
        display: ["Syne", "system-ui", "sans-serif"],
        sans: ['"DM Sans"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
