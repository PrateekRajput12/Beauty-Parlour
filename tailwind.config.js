/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'blush-pink': '#F4E4E1',
        'blush-pink-dark': '#E8C5C0',
        'nude-beige': '#E8DCC6',
        'nude-beige-dark': '#D4C4A8',
        'champagne-gold': '#D4AF37',
        'champagne-gold-light': '#F5E6D3',
        'soft-lavender': '#E6E1F5',
        'lavender': '#D4C5E8',
      },
      fontFamily: {
        'display': ['Playfair Display', 'serif'],
        'body': ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

