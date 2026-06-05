/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bebas Neue"', "monospace"],
        mono: ['"Geist Mono"', '"DM Mono"', "monospace"],
      },
      colors: {
        void: "#020408",
        deep: "#050A12",
        "neon-cyan": "#00F5FF",
        "neon-green": "#00FF88",
        "neon-red": "#FF3366",
        "neon-amber": "#FFB800",
      },
      backdropBlur: {
        xs: "2px",
        "3xl": "48px",
      },
    },
  },
  plugins: [],
};
