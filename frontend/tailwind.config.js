/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // deep forest greens (primary)
        forest: { 50: '#f1f6ef', 100: '#dfeadb', 200: '#bfd5b8', 300: '#96b98c', 400: '#6f9a64', 500: '#527d49', 600: '#3f6238', 700: '#314c2e', 800: '#243a24', 900: '#1a2c1b', 950: '#101c12' },
        cream: { 50: '#fdfbf5', 100: '#f8f3e6', 200: '#f0e8d2', 300: '#e4d8b8' },
        saffron: { 300: '#f0c36b', 400: '#e8ac3e', 500: '#d6921f', 600: '#b3751a' },
        clay: { 300: '#d9a58b', 400: '#c9825f', 500: '#b5654a', 600: '#98503a' },
        lotus: { 200: '#e4d3ea', 300: '#c9aad3', 400: '#a982ba', 500: '#8b5f9f', 600: '#6f4a82' },
        ink: '#223326',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', '"Noto Sans Kannada"', '"Noto Sans Tamil"', '"Noto Sans Telugu"', 'Georgia', 'serif'],
        sans: ['"Nunito Sans"', '"Noto Sans Kannada"', '"Noto Sans Tamil"', '"Noto Sans Telugu"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(31,61,43,.28)',
        glow: '0 0 0 6px rgba(127,174,110,.18)',
      },
      keyframes: {
        // Login page leaves: the outer element falls, the inner one swirls and flips.
        'leaf-fall': {
          '0%': { transform: 'translate3d(0,-12vh,0)', opacity: '0' },
          '8%': { opacity: '.9' },
          '92%': { opacity: '.9' },
          '100%': { transform: 'translate3d(var(--drift,0px),112vh,0)', opacity: '0' },
        },
        'leaf-swirl': {
          '0%':   { transform: 'translateX(0) rotate(0deg) rotateY(0deg)' },
          '25%':  { transform: 'translateX(46px) rotate(90deg) rotateY(160deg)' },
          '50%':  { transform: 'translateX(0) rotate(180deg) rotateY(360deg)' },
          '75%':  { transform: 'translateX(-46px) rotate(270deg) rotateY(520deg)' },
          '100%': { transform: 'translateX(0) rotate(360deg) rotateY(720deg)' },
        },
        'page-in': { '0%': { opacity: '0', transform: 'translateY(8px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        'fade-in': { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        'float': { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        'breathe': { '0%,100%': { transform: 'scale(1)', opacity: '.55' }, '50%': { transform: 'scale(1.08)', opacity: '.85' } },
        'pulse-ring': { '0%': { boxShadow: '0 0 0 0 rgba(181,101,74,.55)' }, '100%': { boxShadow: '0 0 0 16px rgba(181,101,74,0)' } },
      },
      animation: {
        'leaf-fall': 'leaf-fall 14s linear infinite',
        'leaf-swirl': 'leaf-swirl 6s ease-in-out infinite',
        'page-in': 'page-in .55s cubic-bezier(.22,.8,.3,1) both',
        'fade-in': 'fade-in .8s ease both',
        'float': 'float 7s ease-in-out infinite',
        'breathe': 'breathe 9s ease-in-out infinite',
        'pulse-ring': 'pulse-ring 1.2s ease-out infinite',
      },
    },
  },
  plugins: [],
}
