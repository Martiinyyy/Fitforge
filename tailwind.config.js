/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forge: {
          void: '#04070F',
          deep: '#080E1C',
          navy: '#0C1528',
          mid: '#132040',
          border: '#1A2B50',
          electric: '#1D6FFF',
          glow: '#4D9FFF',
          ice: '#A8CFFF',
          white: '#EEF2FF',
          muted: '#6B7FA3',
          dim: '#3D506E',
        },
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'smoke-1': 'smoke1 18s ease-in-out infinite',
        'smoke-2': 'smoke2 22s ease-in-out infinite',
        'smoke-3': 'smoke3 26s ease-in-out infinite',
        'smoke-4': 'smoke4 20s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.4s ease-out forwards',
        'slide-in': 'slideIn 0.5s ease-out forwards',
        shimmer: 'shimmer 2s linear infinite',
      },
      keyframes: {
        smoke1: {
          '0%, 100%': { transform: 'translate(0%, 0%) scale(1)', opacity: '0.4' },
          '33%': { transform: 'translate(3%, -8%) scale(1.1)', opacity: '0.6' },
          '66%': { transform: 'translate(-2%, 5%) scale(0.95)', opacity: '0.3' },
        },
        smoke2: {
          '0%, 100%': { transform: 'translate(0%, 0%) scale(1)', opacity: '0.3' },
          '40%': { transform: 'translate(-5%, 8%) scale(1.15)', opacity: '0.5' },
          '70%': { transform: 'translate(4%, -4%) scale(0.9)', opacity: '0.25' },
        },
        smoke3: {
          '0%, 100%': { transform: 'translate(0%, 0%) scale(1)', opacity: '0.35' },
          '50%': { transform: 'translate(6%, -10%) scale(1.2)', opacity: '0.55' },
        },
        smoke4: {
          '0%, 100%': { transform: 'translate(0%, 0%) scale(1)', opacity: '0.2' },
          '45%': { transform: 'translate(-8%, 6%) scale(1.1)', opacity: '0.4' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideIn: {
          from: { opacity: '0', transform: 'translateX(-20px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      boxShadow: {
        electric: '0 0 20px rgba(29,111,255,0.3), 0 0 40px rgba(29,111,255,0.1)',
        'electric-sm': '0 0 10px rgba(29,111,255,0.2)',
        card: '0 4px 24px rgba(0,0,0,0.4)',
        'card-hover': '0 8px 40px rgba(0,0,0,0.5), 0 0 20px rgba(29,111,255,0.1)',
      },
    },
  },
  plugins: [],
}
