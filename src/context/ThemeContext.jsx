import React, { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext({ light: false, toggle: () => {} });

export function ThemeProvider({ children }) {
  const [light, setLight] = useState(() => {
    if (typeof window === 'undefined') return false;
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'light';
    // Dark is the flagship mode — only flip to light if explicitly preferred
    return window.matchMedia('(prefers-color-scheme: light)').matches;
  });

  useEffect(() => {
    if (light) {
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
    }
    localStorage.setItem('theme', light ? 'light' : 'dark');
  }, [light]);

  const toggle = () => setLight(v => !v);

  return (
    <ThemeContext.Provider value={{ light, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
