/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        orange: "#f06426",
        blue: "#5271fe",
        teal: "#54b49f",
        yellow: "#ffde5a",
        navy: "#1a3f73",
        cream: "#fefff1",
        peach: "#eaaa7e",
        slate: "#7f8cb4",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      borderRadius: {
        blob: "68% 32% 62% 38% / 45% 55% 45% 55%",
      },
      keyframes: {
        bob: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        drift: {
          "0%": { transform: "translateX(0px)" },
          "50%": { transform: "translateX(24px)" },
          "100%": { transform: "translateX(0px)" },
        },
        popIn: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0px)" },
        },
      },
      animation: {
        bob: "bob 5s ease-in-out infinite",
        drift: "drift 9s ease-in-out infinite",
        popIn: "popIn 0.6s ease-out both",
      },
    },
  },
  plugins: [],
};
