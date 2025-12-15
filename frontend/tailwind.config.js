/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blood: '#E74C3C',
        'blood-dark': '#C0392B',
        'blood-light': '#FADBD8',
      },
    },
  },
  plugins: [],
}
