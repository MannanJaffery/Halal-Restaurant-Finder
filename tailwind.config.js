/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1B4332',
        'primary-hover': '#2D6A4F',
        surface: '#F0FFF4',
        'badge-green': '#22C55E',
        'text-dark': '#1A1A1A',
        'text-muted': '#6B7280',
      },
    },
  },
  plugins: [],
}