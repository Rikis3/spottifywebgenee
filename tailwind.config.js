/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        background: '#050505',
        surface: '#121212',
        surfaceHighlight: '#1A1A1A',
        primary: '#E5E5E5',
        secondary: '#A3A3A3',
        accent: '#1DB954',
      }
    },
  },
  plugins: [],
}
