/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // ── Emerald Luxury Light ──────────────────────────────
        canvas:   '#F4F9F6',
        surface:  '#FFFFFF',
        primary:  '#087F5B',
        accent:   '#10B981',
        ink:      '#142D26',
        'ink-muted': '#3D6B5A',
        secondary: '#E4F3EB',
        // ── Emerald Luxury Dark ───────────────────────────────
        'dark-canvas':   '#071C19',
        'dark-surface':  '#102B25',
        'dark-primary':  '#10B981',
        'dark-accent':   '#6EE7B7',
        'dark-ink':      '#F1F8F4',
        'dark-muted':    '#7EC8A8',
        'dark-secondary':'#183B31',
        // ── Legacy (keep old three/ files compiling) ─────────
        void:    '#071C19',
        panel:   '#102B25',
        neon:    '#6EE7B7',
        muted:   '#7EC8A8',
      },
      fontFamily: {
        display: ['"Outfit"',          'system-ui', 'sans-serif'],
        sans:    ['"Plus Jakarta Sans"','system-ui', 'sans-serif'],
        mono:    ['"JetBrains Mono"',  'monospace'],
      },
      boxShadow: {
        'glow-em':   '0 0 40px -8px rgba(8,127,91,0.45)',
        'glow-mint': '0 0 40px -8px rgba(16,185,129,0.4)',
        glowPrimary: '0 0 32px -6px rgba(8,127,91,0.55)',
        glowNeon:    '0 0 32px -6px rgba(16,185,129,0.45)',
        'card-em':   '0 8px 40px rgba(8,127,91,0.10)',
      },
      animation: {
        'float':      'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'spin-slow':  'spin 14s linear infinite',
        'spin-rev':   'spin-rev 10s linear infinite',
        'marquee':    'marquee 32s linear infinite',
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
        marquee: {
          from: { transform: 'translateX(0)' },
          to:   { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
