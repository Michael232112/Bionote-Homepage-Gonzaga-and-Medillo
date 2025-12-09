/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#f6efe5',
        accent: '#ffac25',
        'accent-hover': '#e5961b',
      },
      letterSpacing: {
        tighter: '-0.06em',
        tightest: '-0.08em',
      },
      animation: {
        'scroll': 'scroll 20s linear infinite',
        'spin-slow': 'spin 10s linear infinite',
      },
      keyframes: {
        scroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
