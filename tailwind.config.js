/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        'btg-blue': '#003366',
        'btg-light-blue': '#0066CC',
        'btg-gray': '#F5F7FA',
      }
    },
  },
  plugins: [],
}
