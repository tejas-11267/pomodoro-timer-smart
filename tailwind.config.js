/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        warm: {
          50: '#fef7f0',
          100: '#fdeee0',
          200: '#fbd9bd',
          300: '#f5c5a3',
          400: '#e8b896',
          500: '#d4a574',
          600: '#c98a6e',
          700: '#b07458',
          800: '#8f5e48',
          900: '#6e4a3a',
        },
        peach: {
          50: '#fff5f0',
          100: '#ffe8db',
          200: '#ffd5c2',
          300: '#ffbfa3',
          400: '#f5a882',
          500: '#e8946a',
          600: '#d47d55',
        },
        rose: {
          50: '#fff0f3',
          100: '#ffe0e6',
          200: '#ffc7d1',
          300: '#f2a7b3',
          400: '#d4897e',
          500: '#c47882',
          600: '#a85f6a',
        },
        blush: {
          50: '#fdf2f4',
          100: '#f9dce2',
          200: '#f5c5ce',
          300: '#e8a8b4',
          400: '#d98e9c',
          500: '#c47282',
        },
        skin: {
          light: '#f5dcc4',
          base: '#e8c8a9',
          dark: '#d4a87c',
        },
        dark: {
          900: '#1a1210',
          800: '#211915',
          700: '#2a211c',
          600: '#332a24',
          500: '#3d332c',
          400: '#4a3f37',
        },
        glass: {
          light: 'rgba(245, 197, 163, 0.06)',
          medium: 'rgba(245, 197, 163, 0.10)',
          heavy: 'rgba(245, 197, 163, 0.16)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 6s ease-in-out infinite',
        'breathe': 'breathe 12s ease-in-out infinite',
        'ripple': 'ripple 1s ease-out forwards',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(245,197,163,0.2), 0 0 20px rgba(245,197,163,0.1)' },
          '100%': { boxShadow: '0 0 20px rgba(245,197,163,0.4), 0 0 60px rgba(245,197,163,0.2)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        breathe: {
          '0%, 100%': { transform: 'scale(1)' },
          '33%': { transform: 'scale(1.4)' },
          '50%': { transform: 'scale(1.4)' },
          '83%': { transform: 'scale(1)' },
        },
        ripple: {
          '0%': { transform: 'scale(0)', opacity: 1 },
          '100%': { transform: 'scale(4)', opacity: 0 },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
