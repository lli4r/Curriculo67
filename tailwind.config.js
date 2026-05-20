/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        rose: {
          50:  '#fff5f7',
          100: '#ffe4ea',
          200: '#ffc9d5',
          300: '#ffa0b4',
          400: '#ff6b8a',
          500: '#f83b62',
          600: '#e51d47',
          700: '#c1123a',
          800: '#a11235',
          900: '#891333',
        },
        blush: {
          50:  '#fdf6f8',
          100: '#faedf1',
          200: '#f5dae3',
          300: '#edbfcc',
          400: '#e29aae',
          500: '#d4758f',
          600: '#bc5573',
          700: '#9e4060',
          800: '#843554',
          900: '#712f4a',
        },
      },
      fontFamily: {
        sans: ['var(--font-nunito)', 'sans-serif'],
        display: ['var(--font-playfair)', 'serif'],
      },
    },
  },
  plugins: [],
}
