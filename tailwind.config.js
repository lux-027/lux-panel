/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#1a73e8',
          50: '#eaf3ff',
          100: '#d6eaff',
          700: '#155acb'
        }
      }
    }
  },
  plugins: []
}
