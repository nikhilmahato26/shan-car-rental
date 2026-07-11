/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        luxuryBlack: '#111111',
        luxuryDark: '#1B1B1B',
        gold: {
          DEFAULT: '#D4AF37',
          light: '#E8C76A',
        },
        luxuryBg: '#F8F6F2',
        mutedText: '#BEBEBE',
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'serif'],
        body: ['Poppins', 'sans-serif'],
        button: ['Montserrat', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}

