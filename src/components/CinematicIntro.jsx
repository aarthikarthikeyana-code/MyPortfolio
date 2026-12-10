import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, SkipForward } from 'lucide-react';

export default function CinematicIntro({ onComplete, onExploreProjects }) {
  const [scene, setScene] = useState(1);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      onComplete();
      return;
    }

    const t1 = setTimeout(() => setScene(2), 950);
    const t2 = setTimeout(() => setScene(3), 1850);
    const t3 = setTimeout(() => setScene(4), 2850);
    const t4 = setTimeout(() => setScene(5), 3750);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onComplete]);

  const finishIntro = (targetSection = 'home') => {
    setExiting(true);
    setTimeout(() => {
      if (targetSection === 'projects' && onExploreProjects) {
        onExploreProjects();
      } else {
        onComplete();
      }
    }, 650);
  };

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.08 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[80] bg-[#020207] flex flex-col items-center justify-center overflow-hidden px-6"
        >
          {/* Scene 1: Traveling Light Beam */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: scene >= 1 ? 1.4 : 0, opacity: scene >= 1 ? [0, 1, 0.35] : 0 }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
            className="absolute h-[2px] w-full max-w-4xl bg-gradient-to-r from-transparent via-cyan-400 to-transparent blur-[1px]"
          />

          {/* Scene 2: Volumetric Aura & Abstract Rings */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: scene >= 2 ? 1 : 0, scale: scene >= 2 ? 1 : 0.5 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="absolute w-[340px] h-[340px] sm:w-[520px] sm:h-[520px] rounded-full border border-violet-500/25 shadow-[0_0_120px_rgba(139,92,246,0.22)] pointer-events-none"
          />
          <motion.div
            initial={{ opacity: 0, rotate: 0 }}
            animate={{ opacity: scene >= 2 ? 0.6 : 0, rotate: 180 }}
            transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
            className="absolute w-[240px] h-[240px] sm:w-[380px] sm:h-[380px] rounded-full border border-cyan-400/20 border-dashed pointer-events-none"
          />

          {/* Skip Intro Button */}
          <button
            type="button"
            onClick={() => finishIntro('home')}
            className="absolute top-6 right-6 z-20 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/15 text-xs font-mono uppercase tracking-widest text-slate-300 hover:border-cyan-400 hover:text-cyan-300 transition-colors"
          >
            <span>Skip Intro</span>
            <SkipForward className="w-3.5 h-3.5" />
          </button>

          {/* Center Stage Content */}
          <div className="relative z-10 text-center max-w-4xl space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: scene >= 2 ? 1 : 0, y: scene >= 2 ? 0 : 12 }}
              transition={{ duration: 0.7 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-500/10 border border-violet-400/30 text-[11px] font-mono uppercase tracking-[0.25em] text-cyan-300"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>The Digital Universe Of</span>
            </motion.div>

            {/* Scene 3: Name Reveal */}
            <motion.h1
              initial={{ opacity: 0, letterSpacing: '0.28em', filter: 'blur(12px)' }}
              animate={{
                opacity: scene >= 3 ? 1 : 0,
                letterSpacing: scene >= 3 ? '0.04em' : '0.28em',
                filter: scene >= 3 ? 'blur(0px)' : 'blur(12px)',
              }}
              transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-4xl sm:text-6xl md:text-7xl font-extrabold bg-gradient-to-r from-white via-cyan-200 to-violet-400 bg-clip-text text-transparent"
            >
              AARTHI KARTHIKEYAN
            </motion.h1>

            {/* Scene 4: Roles Reveal */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: scene >= 4 ? 1 : 0, y: scene >= 4 ? 0 : 16 }}
              transition={{ duration: 0.8 }}
              className="space-y-1.5 font-mono text-xs sm:text-sm tracking-[0.22em] text-slate-300"
            >
              <p className="text-cyan-300">FRONTEND REACT.JS DEVELOPER</p>
              <p className="text-violet-300">MOBILE APPLICATION DEVELOPER</p>
            </motion.div>

            {/* Scene 5: CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: scene >= 5 ? 1 : 0, y: scene >= 5 ? 0 : 20 }}
              transition={{ duration: 0.7 }}
              className="pt-4 flex flex-wrap items-center justify-center gap-4"
            >
              <button
                type="button"
                onClick={() => finishIntro('home')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-cyan-400 to-violet-600 text-slate-950 font-bold text-sm tracking-wide shadow-[0_0_32px_rgba(0,240,255,0.35)] hover:scale-105 transition-transform"
              >
                <span>EXPLORE MY WORLD</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => finishIntro('projects')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white/5 border border-white/20 text-white font-semibold text-sm tracking-wide hover:border-cyan-400 hover:bg-cyan-400/10 transition-all"
              >
                <span>VIEW MY PROJECTS</span>
              </button>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
