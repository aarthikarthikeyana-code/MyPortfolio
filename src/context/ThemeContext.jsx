import React, { createContext, useContext, useEffect } from 'react';

const ThemeContext = createContext({ light: true, toggle: () => {} });

export function ThemeProvider({ children }) {
  useEffect(() => {
    document.documentElement.classList.add('light');
    document.documentElement.classList.remove('dark');
  }, []);

  return (
    <ThemeContext.Provider value={{ light: true, toggle: () => {} }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
