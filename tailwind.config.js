/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './App.tsx', './components/**/*.{ts,tsx}', './constants.ts'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        nothing: ['Space Mono', 'monospace'],
      },
      colors: {
        background: '#0F172A',
        surface: 'rgba(255, 255, 255, 0.05)',
        primary: '#38BDF8',
        secondary: '#F59E0B',
        accent: '#14B8A6',
        glass: 'rgba(255, 255, 255, 0.1)',
      },
      backgroundImage: {
        holographic: 'linear-gradient(135deg, #14B8A6 0%, #38BDF8 52%, #F59E0B 100%)',
      },
    },
  },
  plugins: [],
};
