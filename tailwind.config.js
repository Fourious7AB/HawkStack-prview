/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'move-up-down': 'move-up-down 4s ease-in-out infinite',
      },
      keyframes: {

      }
    },
  },
  plugins: [],
}
