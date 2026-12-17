import React, { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext({ light: false, toggle: () => {} });

export function ThemeProvider({ children }) {
  const [light, setLight] = useState(() => {
    if (typeof window === 'undefined') return false;
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'light';
    // Flagship obsidian botanical theme matches SpotlightRevealHero seamlessly
    return false;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('light', light);
    document.documentElement.classList.toggle('dark', !light);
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
