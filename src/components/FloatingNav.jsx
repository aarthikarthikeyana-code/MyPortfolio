import React from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function FloatingNav({ activeSection, onNavigate }) {
  return (
    <>
      {/* Top Minimal Brand Pill */}
      <header className="fixed top-4 left-4 right-4 z-50 flex items-center justify-between pointer-events-none">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="pointer-events-auto glass-panel px-4 py-2 rounded-full flex items-center gap-3 hover:border-cyan-400/60 transition-colors"
        >
          <img
            src={PORTFOLIO_DATA.owner.photo}
            alt={PORTFOLIO_DATA.owner.name}
            className="w-8 h-8 rounded-full object-cover object-top border border-cyan-400/60"
          />
          <div className="text-left">
            <div className="font-display font-bold text-xs tracking-widest text-white">
              AARTHI<span className="text-cyan-400">.3D</span>
            </div>
            <div className="font-mono text-[9px] text-cyan-300/80 uppercase tracking-wider">
              4 Yrs 3 Mos Exp
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="pointer-events-auto px-5 py-2.5 rounded-full bg-gradient-to-r from-cyan-400/20 to-violet-500/30 border border-cyan-400/50 text-xs font-mono uppercase tracking-widest text-cyan-200 hover:shadow-[0_0_24px_rgba(0,240,255,0.35)] transition-all"
        >
          Connect
        </button>
      </header>

      {/* Bottom Floating Spatial Navigation Dock */}
      <nav
        aria-label="3D Universe Navigation"
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 max-w-[94vw] overflow-x-auto no-scrollbar glass-panel rounded-full p-1.5 flex items-center gap-1"
      >
        {PORTFOLIO_DATA.navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`relative px-3.5 py-2 rounded-full text-[11px] font-mono uppercase tracking-wider whitespace-nowrap transition-colors ${
                isActive ? 'text-slate-950 font-bold' : 'text-slate-300 hover:text-white'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="nav-active-pill"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-300 to-violet-400 -z-10"
                />
              )}
              {item.label}
            </button>
          );
        })}
      </nav>
    </>
  );
}
