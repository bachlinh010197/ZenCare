/** @type {import('tailwindcss').Config} */
module.exports = {
  // NativeWind uses "className" on RN components
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#E6F4FE",
          100: "#CCE9FD",
          200: "#99D3FB",
          300: "#66BCF9",
          400: "#33A6F7",
          500: "#0090F5",
          600: "#0073C4",
          700: "#005693",
          800: "#003A62",
          900: "#001D31",
        },
        secondary: {
          50: "#F0F9F4",
          100: "#D1F0DF",
          200: "#A3E1BF",
          300: "#75D29F",
          400: "#47C37F",
          500: "#2AAE67",
          600: "#228B52",
          700: "#19683E",
          800: "#114629",
          900: "#082315",
        },
      },
    },
  },
  plugins: [],
};
