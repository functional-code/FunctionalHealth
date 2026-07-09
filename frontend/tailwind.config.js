/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#30026e', // Deep purple from the image hero background
          primary: '#672dbb', // Primary purple
          light: '#8e44e2', // Lighter purple for gradients
          accent: '#c026d3', // Fuchsia/magenta for buttons
          surface: '#f9fafb', // Light gray background for cards
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 10px 40px -10px rgba(0,0,0,0.08)',
      }
    },
  },
  plugins: [],
}
