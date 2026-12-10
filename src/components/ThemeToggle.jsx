import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle() {
  const { light, toggle } = useTheme();
  return (
    <motion.button type="button" onClick={toggle} className="theme-toggle"
      whileTap={{ scale: 0.88 }}
      aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'}>
      <AnimatePresence mode="wait" initial={false}>
        {light ? (
          <motion.span key="moon"
            initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.22 }}>
            <Moon className="w-4 h-4" />
          </motion.span>
        ) : (
          <motion.span key="sun"
            initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.22 }}>
            <Sun className="w-4 h-4" />
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
