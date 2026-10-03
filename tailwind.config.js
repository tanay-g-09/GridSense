/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Space Grotesk'", 'sans-serif'],
        body:    ["'Inter'",         'sans-serif'],
      },
      colors: {
        navy: {
          950: '#020912',
          900: '#040f1e',
          800: '#071828',
          700: '#0a2038',
          600: '#0d2848',
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};
