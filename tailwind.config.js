/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        eco: {
          50: '#f0faf4',
          100: '#dcf3e6',
          200: '#bbe6cf',
          300: '#8dd2b1',
          400: '#57b78e',
          500: '#2f9c74',
          600: '#1f7e5e',
          700: '#1b654d',
          800: '#185140',
          900: '#144236',
          950: '#0a251e',
        },
        graphite: {
          50: '#f6f7f7',
          100: '#eceff0',
          200: '#d9dee1',
          300: '#b9c2c8',
          400: '#919ea7',
          500: '#727f8a',
          600: '#5b6871',
          700: '#4a545c',
          800: '#3e464d',
          900: '#373d42',
          950: '#23272a',
        },
      },
      boxShadow: {
        card: '0 1px 3px rgba(10,37,30,0.06), 0 8px 24px -8px rgba(10,37,30,0.12)',
        'card-hover': '0 2px 6px rgba(10,37,30,0.08), 0 16px 40px -12px rgba(10,37,30,0.2)',
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
