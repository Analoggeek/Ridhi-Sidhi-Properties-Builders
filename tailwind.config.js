/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}', './lib/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#14110D',
        ink2: '#221D16',
        cream: '#F7F2E8',
        sand: '#E9DCC3',
        brass: '#B98B4B',
        brassLight: '#D9B477',
        forest: '#24402F',
        forest2: '#31543D',
        clay: '#A65A3E',
        sky1: '#F5E7C9',
      },
      fontFamily: {
        display: ['"Fraunces Variable"', 'Fraunces', 'Georgia', 'serif'],
        sans: ['"Manrope Variable"', 'Manrope', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 20px 50px -22px rgba(20, 17, 13, 0.28)',
        lift: '0 32px 70px -28px rgba(20, 17, 13, 0.38)',
        brass: '0 18px 40px -18px rgba(185, 139, 75, 0.55)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-12px) rotate(1.2deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseDot: {
          '0%, 100%': { opacity: 1, transform: 'scale(1)' },
          '50%': { opacity: 0.45, transform: 'scale(0.8)' },
        },
        spinSlow: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        floaty: 'floaty 7s ease-in-out infinite',
        shimmer: 'shimmer 3.2s linear infinite',
        pulseDot: 'pulseDot 1.8s ease-in-out infinite',
        spinSlow: 'spinSlow 26s linear infinite',
      },
    },
  },
  plugins: [],
};
