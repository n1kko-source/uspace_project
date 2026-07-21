/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#141414',
        mist: '#F5F7F9',
        cloud: '#FFFFFF',
        stone: '#E7ECF1',
        sky: '#E3EDF5',
        soft: '#5C6570',
        accent: '#1A1A1A',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Outfit', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        brand: '0.08em',
      },
      boxShadow: {
        nav: '0 10px 40px -18px rgba(20, 20, 20, 0.18)',
      },
    },
  },
  plugins: [],
}
