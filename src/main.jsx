// Apply saved theme BEFORE React renders — no flash
(function () {
  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'light') document.documentElement.classList.add('light');
    else if (!saved && window.matchMedia('(prefers-color-scheme: light)').matches)
      document.documentElement.classList.add('light');
  } catch {}
})();

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
