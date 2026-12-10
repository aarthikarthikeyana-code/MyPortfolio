import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, SkipForward, Code2, Smartphone, Palette } from 'lucide-react';

export default function CinematicIntro({ onComplete, onExploreProjects }) {
  const [scene, setScene]     = useState(1);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) { onComplete(); return; }

    const t1 = setTimeout(() => setScene(2),  900);
    const t2 = setTimeout(() => setScene(3), 1800);
    const t3 = setTimeout(() => setScene(4), 2800);
    const t4 = setTimeout(() => setScene(5), 3700);

    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, [onComplete]);

  const finish = (target = 'home') => {
    setExiting(true);
    setTimeout(() => {
      if (target === 'projects' && onExploreProjects) onExploreProjects();
      else onComplete();
    }, 700);
  };

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.06 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[80] flex flex-col items-center justify-center overflow-hidden px-6"
          style={{ background: 'linear-gradient(135deg, #F5F1FF 0%, #EDE8FF 40%, #F0E8FF 70%, #F5F1FF 100%)' }}
        >
          {/* ── Background glow orbs ── */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <motion.div
              className="absolute top-[-20%] left-[-15%] w-[50vw] h-[50vw] rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(112,40,245,0.18) 0%, transparent 70%)', filter: 'blur(60px)' }}
              animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute bottom-[-15%] right-[-10%] w-[45vw] h-[45vw] rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(244,91,218,0.15) 0%, transparent 70%)', filter: 'blur(60px)' }}
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.9, 0.5] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            />
            <motion.div
              className="absolute top-[30%] right-[-5%] w-[30vw] h-[30vw] rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(0,217,232,0.12) 0%, transparent 70%)', filter: 'blur(50px)' }}
              animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.8, 0.4] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            />
          </div>

          {/* ── Grid pattern ── */}
          <div className="absolute inset-0 pointer-events-none opacity-40"
            style={{
              backgroundImage: 'linear-gradient(rgba(112,40,245,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(112,40,245,0.06) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }} />

          {/* ── Scene 1: Gradient light beam ── */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: scene >= 1 ? 1.4 : 0, opacity: scene >= 1 ? [0, 1, 0.4] : 0 }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
            className="absolute h-[2px] w-full max-w-3xl pointer-events-none"
            style={{ background: 'linear-gradient(to right, transparent, #7028F5, #F45BDA, #00D9E8, transparent)' }}
          />

          {/* ── Scene 2: Rotating rings ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: scene >= 2 ? 1 : 0, scale: scene >= 2 ? 1 : 0.4 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="absolute pointer-events-none"
            style={{ width: 'min(520px, 85vw)', height: 'min(520px, 85vw)' }}
          >
            {/* Outer ring */}
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{ border: '2px solid', borderColor: 'rgba(112,40,245,0.25)', boxShadow: '0 0 60px rgba(112,40,245,0.12)' }}
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            />
            {/* Middle dashed ring */}
            <motion.div
              className="absolute inset-8 rounded-full"
              style={{ border: '1.5px dashed', borderColor: 'rgba(244,91,218,0.3)' }}
              animate={{ rotate: -360 }}
              transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
            />
            {/* Inner ring */}
            <motion.div
              className="absolute inset-16 rounded-full"
              style={{ border: '1px solid', borderColor: 'rgba(0,217,232,0.25)', boxShadow: '0 0 30px rgba(0,217,232,0.08)' }}
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            />

            {/* Orbital dots */}
            {['#7028F5', '#F45BDA', '#00D9E8', '#176BFF'].map((color, i) => (
              <motion.div key={color}
                className="absolute w-3 h-3 rounded-full top-1/2 left-1/2"
                style={{ marginTop: '-6px', marginLeft: '-6px', background: color, boxShadow: `0 0 14px ${color}` }}
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear', delay: -(i * 5) }}
                transformTemplate={({ rotate }) => `rotate(${rotate}) translateX(min(258px, 42.3vw)) rotate(-${rotate})`}
              />
            ))}
          </motion.div>

          {/* ── Floating tech icon cards ── */}
          <AnimatePresence>
            {scene >= 2 && (
              <>
                {[
                  { Icon: Smartphone, label: 'Flutter', color: '#7028F5', x: '-42vw', y: '-10vh', delay: 0.1 },
                  { Icon: Code2,      label: 'React.js', color: '#176BFF', x: '38vw',  y: '-14vh', delay: 0.25 },
                  { Icon: Palette,    label: 'UI/UX',    color: '#F45BDA', x: '-38vw', y: '12vh',  delay: 0.4 },
                  { Icon: Code2,      label: 'Python',   color: '#00D9E8', x: '36vw',  y: '14vh',  delay: 0.55 },
                ].map(({ Icon, label, color, x, y, delay }) => (
                  <motion.div key={label}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    transition={{ opacity: { delay, duration: 0.5 }, scale: { delay, duration: 0.5 }, y: { duration: 3, repeat: Infinity, ease: 'easeInOut', delay: delay * 2 } }}
                    className="absolute hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl"
                    style={{ transform: `translate(${x}, ${y})`, background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(14px)', border: `1.5px solid ${color}30`, boxShadow: `0 4px 24px ${color}20` }}
                  >
                    <Icon className="w-4 h-4" style={{ color }} />
                    <span className="text-xs font-bold" style={{ color }}>{label}</span>
                  </motion.div>
                ))}
              </>
            )}
          </AnimatePresence>

          {/* ── Skip button ── */}
          <button type="button" onClick={() => finish('home')}
            className="absolute top-6 right-6 z-20 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono uppercase tracking-widest transition-all"
            style={{ background: 'rgba(255,255,255,0.7)', border: '1.5px solid rgba(112,40,245,0.2)', color: '#7028F5', backdropFilter: 'blur(12px)' }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#7028F5'; e.currentTarget.style.background = 'rgba(112,40,245,0.08)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(112,40,245,0.2)'; e.currentTarget.style.background = 'rgba(255,255,255,0.7)'; }}>
            <span>Skip Intro</span>
            <SkipForward className="w-3.5 h-3.5" />
          </button>

          {/* ── Centre stage content ── */}
          <div className="relative z-10 text-center max-w-4xl space-y-6">

            {/* Eyebrow badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: scene >= 2 ? 1 : 0, y: scene >= 2 ? 0 : 12 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-[0.25em]"
              style={{ background: 'rgba(112,40,245,0.1)', border: '1px solid rgba(112,40,245,0.25)', color: '#7028F5', backdropFilter: 'blur(8px)' }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>The Digital World Of</span>
            </motion.div>

            {/* Name reveal */}
            <motion.h1
              initial={{ opacity: 0, letterSpacing: '0.3em', filter: 'blur(16px)' }}
              animate={{
                opacity: scene >= 3 ? 1 : 0,
                letterSpacing: scene >= 3 ? '0.04em' : '0.3em',
                filter: scene >= 3 ? 'blur(0px)' : 'blur(16px)',
              }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight"
              style={{ background: 'linear-gradient(135deg, #7028F5 0%, #F45BDA 40%, #176BFF 80%, #00D9E8 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}
            >
              AARTHI KARTHIKEYAN
            </motion.h1>

            {/* Roles */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: scene >= 4 ? 1 : 0, y: scene >= 4 ? 0 : 16 }}
              transition={{ duration: 0.8 }}
              className="space-y-1.5"
            >
              <p className="font-mono text-xs sm:text-sm tracking-[0.25em] font-semibold" style={{ color: '#7028F5' }}>
                FLUTTER DEVELOPER
              </p>
              <p className="font-mono text-xs sm:text-sm tracking-[0.25em] font-semibold" style={{ color: '#F45BDA' }}>
                FRONTEND DEVELOPER &nbsp;•&nbsp; UI/UX DESIGNER
              </p>
            </motion.div>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: scene >= 5 ? 1 : 0, y: scene >= 5 ? 0 : 20 }}
              transition={{ duration: 0.7 }}
              className="pt-4 flex flex-wrap items-center justify-center gap-4"
            >
              <button type="button" onClick={() => finish('home')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-white font-bold text-sm tracking-wide hover:scale-105 transition-transform"
                style={{ background: 'linear-gradient(135deg, #7028F5, #F45BDA)', boxShadow: '0 8px 40px rgba(112,40,245,0.4)' }}>
                <span>EXPLORE MY WORLD</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button type="button" onClick={() => finish('projects')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-semibold text-sm tracking-wide transition-all hover:scale-105"
                style={{ background: 'rgba(255,255,255,0.75)', border: '1.5px solid rgba(112,40,245,0.3)', color: '#7028F5', backdropFilter: 'blur(12px)' }}>
                <span>VIEW MY PROJECTS</span>
              </button>
            </motion.div>

            {/* Loading dots below CTAs */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: scene < 5 ? 1 : 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center justify-center gap-2 pt-2"
            >
              {[0, 1, 2].map(i => (
                <motion.div key={i} className="w-1.5 h-1.5 rounded-full"
                  style={{ background: '#7028F5' }}
                  animate={{ scale: [1, 1.5, 1], opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }} />
              ))}
            </motion.div>
          </div>

          {/* ── Floating particles ── */}
          {[...Array(10)].map((_, i) => {
            const colors = ['#7028F5','#F45BDA','#176BFF','#00D9E8','#7028F5','#F45BDA','#176BFF','#00D9E8','#7028F5','#F45BDA'];
            return (
              <motion.div key={i} className="absolute rounded-full pointer-events-none hidden sm:block"
                style={{
                  width: `${4 + (i % 5) * 2}px`, height: `${4 + (i % 5) * 2}px`,
                  background: colors[i], opacity: 0.5,
                  top: `${10 + (i * 7.8) % 80}%`,
                  left: `${5 + (i * 11.3) % 90}%`,
                }}
                animate={{ y: [0, -(16 + i * 4), 0], opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }}
              />
            );
          })}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
