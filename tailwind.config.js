/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'heading': ['Marcellus', 'serif'],
        'body': ['Jost', 'sans-serif'],
      },
      colors: {
        'primary': '#8C907E',
        'dark': '#212529',
        'light': '#F1F1F0',
        'gray-custom': '#8f8f8f',
      },
      letterSpacing: {
        'custom': '0.03rem',
      },
    },
  },
  plugins: [],
}

