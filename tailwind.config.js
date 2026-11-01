/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          950: '#0c1711',
          900: '#14221A', // Deep Forest
          800: '#243B32', // Forest Green
          700: '#2f4f42',
          600: '#3d6554',
          100: '#e5eee8',
          50: '#f2f7f4'
        },
        gold: {
          50: '#fdfbf7',
          100: '#fbf5ea',
          200: '#f5e7cc',
          300: '#e8d594',
          400: '#dfc364',
          500: '#D4AF37', // Champagne Gold
          600: '#bfa02e',
          700: '#9d773c',
          800: '#75552b',
          900: '#4e371a'
        },
        sand: {
          50: '#FAF8F5', // Warm Linen
          100: '#f7f4ee',
          200: '#ede5d6',
          300: '#D5C7A6', // Sand
          400: '#c4b48f',
        },
        charcoal: {
          900: '#1d1e1b',
          800: '#292A26', // Charcoal
          700: '#383a34',
          600: '#4f524a',
          500: '#71756a'
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Noto Serif Bengali"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Hind Siliguri"', 'system-ui', 'sans-serif'],
        bnHeading: ['"Noto Serif Bengali"', '"Cormorant Garamond"', 'serif'],
        bnBody: ['"Hind Siliguri"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
