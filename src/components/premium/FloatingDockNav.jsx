import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';

export default function FloatingDockNav({ owner, navItems, activeId }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* Top Apple-inspired Minimal Glass Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-6">
          <a href="#home" className="flex items-center gap-2.5 group">
            <span className="w-9 h-9 rounded-xl bg-slate-950 text-white font-display font-extrabold text-sm flex items-center justify-center group-hover:bg-blue-600 transition-colors">
              AK
            </span>
            <div className="leading-tight">
              <span className="block font-display text-sm sm:text-base font-bold text-slate-950">
                {owner.name}
              </span>
              <span className="hidden sm:block font-mono-code text-[10px] text-slate-500">
                Flutter · React · MERN · UI/UX
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-6" aria-label="Primary Navigation">
            {navItems
              .filter((n) => n.id !== 'home')
              .map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`relative py-1 text-xs font-semibold transition-colors ${
                      isActive ? 'text-blue-600' : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="top-nav-pill"
                        className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-blue-600"
                      />
                    )}
                  </a>
                );
              })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={owner.resumeUrl}
              download={owner.resumeFileName}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-950 hover:bg-blue-600 text-white text-xs font-semibold transition-colors shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden w-10 h-10 rounded-xl border border-slate-200 bg-white text-slate-900 flex items-center justify-center"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-b border-slate-200 overflow-hidden"
            >
              <div className="px-6 py-4 flex flex-col gap-2">
                {navItems.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMenuOpen(false)}
                    className={`px-3 py-2 rounded-xl text-sm font-semibold ${
                      activeId === item.id ? 'bg-blue-50 text-blue-600' : 'text-slate-700'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href={owner.resumeUrl}
                  download={owner.resumeFileName}
                  onClick={() => setMenuOpen(false)}
                  className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-slate-950 text-white text-sm font-semibold"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Interactive Floating Bottom Navigation Dock (Desktop) */}
      <nav
        aria-label="Quick section dock"
        className="hidden md:flex fixed bottom-5 left-1/2 -translate-x-1/2 z-40 items-center gap-1 px-2.5 py-2 rounded-full bg-white/85 backdrop-blur-xl border border-slate-200/90 shadow-[0_18px_40px_-12px_rgba(15,23,42,0.18)]"
      >
        {navItems.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                isActive ? 'text-white' : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="floating-dock-pill"
                  className="absolute inset-0 rounded-full bg-slate-950"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </a>
          );
        })}
      </nav>
    </>
  );
}
