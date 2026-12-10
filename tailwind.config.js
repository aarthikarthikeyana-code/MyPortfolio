/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg:      '#09090B',
        surface: '#18181B',
        s2:      '#27272A',
        violet:  '#7C3AED',
        violet2: '#8B5CF6',
        neon:    '#06B6D4',
        neon2:   '#22D3EE',
        rose:    '#F43F5E',
        amber:   '#F59E0B',
        em:      '#10B981',
        ink:     '#FAFAFA',
        ink2:    '#E4E4E7',
        muted:   '#71717A',
        // legacy
        primary: '#7C3AED',
        void:    '#09090B',
        panel:   '#18181B',
        neonold: '#06B6D4',
        mutedold:'#71717A',
      },
      fontFamily: {
        display: ['"Outfit"',          'system-ui', 'sans-serif'],
        sans:    ['"Plus Jakarta Sans"','system-ui', 'sans-serif'],
        mono:    ['"JetBrains Mono"',  'monospace'],
      },
      animation: {
        'spin-slow': 'spin 18s linear infinite',
        'spin-rev':  'spin-rev 12s linear infinite',
        'float':     'float 5s ease-in-out infinite',
        'float-s':   'float 7s ease-in-out infinite',
        'marquee':   'marquee 28s linear infinite',
      },
      keyframes: {
        'spin-rev': {
          from: { transform: 'rotate(360deg)' },
          to:   { transform: 'rotate(0deg)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%':     { transform: 'translateY(-12px)' },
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
