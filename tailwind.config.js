/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Cinzel', 'Georgia', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        gold: {
          light: '#e8c257',
          DEFAULT: '#c59b27',
          hover: '#dcae32',
          dark: '#9e7b1c',
        },
        brand: {
          50: '#f6f6f4',
          100: '#e7e6e0',
          200: '#d1cfc3',
          300: '#b4b09f',
          400: '#97917c',
          500: '#7e7864',
          600: '#645f4f',
          700: '#504c40',
          800: '#434037',
          900: '#3a3730',
          950: '#1f1d19',
        },
      },
    },
  },
  plugins: [],
};
