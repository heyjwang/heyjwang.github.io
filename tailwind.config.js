/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f8fafc',
          100: '#eef4f8',
          500: '#4f7b9f',
          700: '#2e4d66',
          900: '#132533',
        },
      },
      boxShadow: {
        soft: '0 16px 40px rgba(19, 37, 51, 0.08)',
      },
    },
  },
  plugins: [],
}
