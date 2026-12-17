import React, { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext({ light: false, toggle: () => {} });

export function ThemeProvider({ children }) {
  const [light, setLight] = useState(() => {
    if (typeof window === 'undefined') return true;
    const saved = localStorage.getItem('theme-v2');
    if (saved) return saved === 'light';
    // Pale Green & White flagship theme
    return true;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('light', light);
    document.documentElement.classList.toggle('dark', !light);
    localStorage.setItem('theme-v2', light ? 'light' : 'dark');
  }, [light]);

  const toggle = () => setLight(v => !v);

  return (
    <ThemeContext.Provider value={{ light, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
