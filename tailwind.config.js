/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        nexora: {
          primary: "#0037B0",
          background: "#FAF8FF",
          ink: "#1A1B23",
          muted: "#434655",
          teal: "#0F766E",
          amber: "#7F2500",
        },
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Ubuntu", "sans-serif"],
        mono: ["Space Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
