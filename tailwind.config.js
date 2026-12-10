/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        void:    '#080B16',
        panel:   '#111528',
        primary: '#7657FF',
        neon:    '#00D5FF',
        muted:   '#A5A9BC',
      },
      fontFamily: {
        display: ['"Outfit"',          'system-ui', 'sans-serif'],
        sans:    ['"Plus Jakarta Sans"','system-ui', 'sans-serif'],
        mono:    ['"JetBrains Mono"',  'monospace'],
      },
      boxShadow: {
        glowPrimary: '0 0 32px -6px rgba(118,87,255,0.55)',
        glowNeon:    '0 0 32px -6px rgba(0,213,255,0.45)',
        glass:       '0 8px 32px rgba(0,0,0,0.35)',
      },
      backgroundImage: {
        'glass-surface': 'linear-gradient(135deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))',
      },
      animation: {
        'spin-slow': 'spin 14s linear infinite',
      },
    },
  },
  plugins: [],
};
