/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          50: '#fbf7ff',
          100: '#f1e6ff',
          200: '#dfc6ff',
          300: '#c99dff',
          400: '#a970ff',
          500: '#8748e8',
          600: '#6d2fc7',
          700: '#55239d',
          800: '#391665',
          900: '#210936',
        },
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.58', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.08)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '100% 50%' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        pulseGlow: 'pulseGlow 4.5s ease-in-out infinite',
        shimmer: 'shimmer 5s ease infinite',
      },
    },
  },
  plugins: [],
}
