/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#E01A1A',
          'red-bright': '#FF0202',
          'red-dark': '#B91C1C',
          dark: '#0D1117',
          charcoal: '#161B22',
          gray: '#F4F5F7',
        },
      },
      fontFamily: {
        display: ['Teko', 'sans-serif'],
        sans: ['Poppins', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 10px 30px rgba(0, 0, 0, 0.07)',
        'card-hover': '0 18px 40px rgba(0, 0, 0, 0.12)',
      },
    },
  },
  plugins: [],
};
