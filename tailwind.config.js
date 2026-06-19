/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      fontFamily: {
        rounded: [
          "SF Pro Rounded",
          "Hiragino Maru Gothic ProN",
          "Meiryo",
          "MS PGothic",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};
