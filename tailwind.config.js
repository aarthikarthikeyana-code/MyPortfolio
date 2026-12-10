/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Light theme palette from reference
        canvas:  '#F5F1FF',
        surface: '#FFFFFF',
        'purple-brand': '#7028F5',
        'blue-brand':   '#176BFF',
        cyan:    '#00D9E8',
        pink:    '#F45BDA',
        ink:     '#111638',
        'ink-muted': '#6B6F8E',
        // Legacy dark tokens (kept so old three/ files compile)
        void:    '#080B16',
        panel:   '#111528',
        primary: '#7028F5',
        neon:    '#00D9E8',
        muted:   '#6B6F8E',
      },
      fontFamily: {
        display: ['"Outfit"', 'system-ui', 'sans-serif'],
        sans:    ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'glow-purple': '0 0 40px -8px rgba(112,40,245,0.45)',
        'glow-blue':   '0 0 40px -8px rgba(23,107,255,0.4)',
        'glow-cyan':   '0 0 40px -8px rgba(0,217,232,0.4)',
        'glow-pink':   '0 0 40px -8px rgba(244,91,218,0.4)',
        'card-light':  '0 8px 40px rgba(112,40,245,0.12)',
        'card-hover':  '0 20px 60px rgba(112,40,245,0.22)',
        // Legacy
        glowPrimary: '0 0 32px -6px rgba(112,40,245,0.55)',
        glowNeon:    '0 0 32px -6px rgba(0,217,232,0.45)',
      },
      backgroundImage: {
        'gradient-brand':    'linear-gradient(135deg, #7028F5 0%, #176BFF 50%, #00D9E8 100%)',
        'gradient-hero':     'linear-gradient(135deg, #7028F5 0%, #F45BDA 100%)',
        'gradient-pink':     'linear-gradient(135deg, #F45BDA 0%, #176BFF 100%)',
        'gradient-sunset':   'linear-gradient(135deg, #7028F5 0%, #F45BDA 50%, #176BFF 100%)',
      },
      animation: {
        'float':       'float 6s ease-in-out infinite',
        'float-slow':  'float 8s ease-in-out infinite',
        'float-fast':  'float 4s ease-in-out infinite',
        'spin-slow':   'spin 14s linear infinite',
        'spin-rev':    'spin-rev 10s linear infinite',
        'pulse-glow':  'pulse-glow 3s ease-in-out infinite',
        'marquee':     'marquee 32s linear infinite',
        'orbit':       'orbit 12s linear infinite',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%':     { transform: 'translateY(-16px)' },
        },
        'spin-rev': {
          from: { transform: 'rotate(360deg)' },
          to:   { transform: 'rotate(0deg)' },
        },
        'pulse-glow': {
          '0%,100%': { boxShadow: '0 0 20px rgba(112,40,245,0.3)' },
          '50%':     { boxShadow: '0 0 60px rgba(112,40,245,0.6)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to:   { transform: 'translateX(-50%)' },
        },
        orbit: {
          from: { transform: 'rotate(0deg) translateX(130px) rotate(0deg)' },
          to:   { transform: 'rotate(360deg) translateX(130px) rotate(-360deg)' },
        },
      },
    },
  },
  plugins: [],
};
