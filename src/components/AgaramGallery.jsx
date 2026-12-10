import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play, Pause, Maximize2 } from 'lucide-react';

/**
 * Premium Agaram screenshot gallery.
 * Layout:
 *  - Hero phone frame (centre, large)
 *  - Side thumbnail strip (left + right on desktop, row on mobile)
 *  - Auto-play toggle with progress dot indicators
 *  - Fan/parallax entrance animation per screen
 */
export default function AgaramGallery({ screenshots, onExpand }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [direction, setDirection] = useState(1); // 1 = forward, -1 = back
  const count = screenshots.length;
  const timerRef = useRef(null);

  const go = (next, dir) => {
    setDirection(dir);
    setActive((next + count) % count);
  };

  const prev = () => go(active - 1, -1);
  const next = () => go(active + 1, 1);

  useEffect(() => {
    if (!playing) return;
    timerRef.current = setInterval(() => {
      setDirection(1);
      setActive((a) => (a + 1) % count);
    }, 2800);
    return () => clearInterval(timerRef.current);
  }, [playing, count]);

  const variants = {
    enter: (d) => ({
      x: d > 0 ? '60%' : '-60%',
      opacity: 0,
      scale: 0.88,
      rotateY: d > 0 ? 18 : -18,
    }),
    center: { x: 0, opacity: 1, scale: 1, rotateY: 0 },
    exit: (d) => ({
      x: d > 0 ? '-60%' : '60%',
      opacity: 0,
      scale: 0.88,
      rotateY: d > 0 ? -18 : 18,
    }),
  };

  return (
    <div className="select-none">
      {/* ---- Phone frame + side thumbnails ---- */}
      <div className="flex items-center justify-center gap-4 md:gap-6">

        {/* Left thumbnails – desktop only */}
        <div className="hidden md:flex flex-col gap-2.5 w-16">
          {screenshots.slice(0, Math.ceil(count / 2)).map((s, i) => (
            <button
              key={s.label}
              type="button"
              onClick={() => { setPlaying(false); go(i, i > active ? 1 : -1); }}
              className={`relative w-16 aspect-[9/19] rounded-xl overflow-hidden border-2 transition-all ${
                active === i
                  ? 'border-cyan-400 shadow-[0_0_16px_rgba(0,240,255,0.55)]'
                  : 'border-white/10 opacity-50 hover:opacity-80'
              }`}
            >
              <img
                src={s.src}
                alt={s.label}
                className="w-full h-full object-cover"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
              {active === i && (
                <div className="absolute inset-0 bg-cyan-400/10 rounded-xl" />
              )}
            </button>
          ))}
        </div>

        {/* Centre hero phone frame */}
        <div
          className="relative flex-shrink-0"
          style={{ perspective: '900px' }}
        >
          {/* Glow behind phone */}
          <div className="absolute inset-0 rounded-[2.4rem] bg-cyan-400/15 blur-2xl scale-90" />

          {/* Phone bezel */}
          <div
            className="relative rounded-[2.4rem] p-[6px] shadow-2xl"
            style={{
              background: 'linear-gradient(145deg, #10b981, #064e3b)',
              boxShadow: '0 0 60px -12px rgba(0, 240, 255, 0.5), 0 24px 60px -24px rgba(0,0,0,0.9)',
              width: '220px',
            }}
          >
            {/* Inner screen */}
            <div className="rounded-[2rem] overflow-hidden bg-black aspect-[9/19.5] relative">
              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.img
                  key={active}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  src={screenshots[active].src}
                  alt={screenshots[active].label}
                  className="w-full h-full object-cover absolute inset-0"
                  onError={(e) => {
                    // Placeholder until file is copied
                    e.target.style.display = 'none';
                    e.target.parentNode.style.background = 'linear-gradient(135deg,#031f1b,#063733)';
                  }}
                />
              </AnimatePresence>

              {/* Screen label pill */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 px-3 py-1 rounded-full bg-black/60 backdrop-blur-sm border border-cyan-400/30 text-[10px] font-mono font-bold text-cyan-300 whitespace-nowrap">
                {screenshots[active].label}
              </div>
            </div>

            {/* Phone home-bar notch */}
            <div className="mt-1.5 flex justify-center">
              <div className="w-14 h-1 rounded-full bg-white/20" />
            </div>
          </div>

          {/* Nav arrows */}
          <button
            type="button"
            onClick={() => { setPlaying(false); prev(); }}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-7 w-7 h-7 rounded-full glass-chip flex items-center justify-center text-white hover:border-cyan-400/60 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => { setPlaying(false); next(); }}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-7 w-7 h-7 rounded-full glass-chip flex items-center justify-center text-white hover:border-cyan-400/60 transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Right thumbnails – desktop only */}
        <div className="hidden md:flex flex-col gap-2.5 w-16">
          {screenshots.slice(Math.ceil(count / 2)).map((s, i) => {
            const realIdx = Math.ceil(count / 2) + i;
            return (
              <button
                key={s.label}
                type="button"
                onClick={() => { setPlaying(false); go(realIdx, realIdx > active ? 1 : -1); }}
                className={`relative w-16 aspect-[9/19] rounded-xl overflow-hidden border-2 transition-all ${
                  active === realIdx
                    ? 'border-cyan-400 shadow-[0_0_16px_rgba(0,240,255,0.55)]'
                    : 'border-white/10 opacity-50 hover:opacity-80'
                }`}
              >
                <img
                  src={s.src}
                  alt={s.label}
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
                {active === realIdx && (
                  <div className="absolute inset-0 bg-cyan-400/10 rounded-xl" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* ---- Mobile thumbnail row ---- */}
      <div className="flex md:hidden gap-2 mt-4 overflow-x-auto no-scrollbar pb-1 justify-center flex-wrap">
        {screenshots.map((s, i) => (
          <button
            key={s.label}
            type="button"
            onClick={() => { setPlaying(false); go(i, i > active ? 1 : -1); }}
            className={`flex-shrink-0 w-11 aspect-[9/19] rounded-lg overflow-hidden border-2 transition-all ${
              active === i
                ? 'border-cyan-400 shadow-[0_0_10px_rgba(0,240,255,0.5)]'
                : 'border-white/10 opacity-50'
            }`}
          >
            <img src={s.src} alt={s.label} className="w-full h-full object-cover" onError={(e) => { e.target.style.display='none'; }} />
          </button>
        ))}
      </div>

      {/* ---- Controls row ---- */}
      <div className="flex items-center justify-center gap-4 mt-4">
        {/* Progress dots */}
        <div className="flex items-center gap-1.5">
          {screenshots.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => { setPlaying(false); go(i, i > active ? 1 : -1); }}
              className={`rounded-full transition-all duration-300 ${
                active === i
                  ? 'w-5 h-2 bg-cyan-400 shadow-[0_0_8px_#00f0ff]'
                  : 'w-2 h-2 bg-white/25 hover:bg-white/50'
              }`}
            />
          ))}
        </div>

        {/* Play / pause */}
        <button
          type="button"
          onClick={() => setPlaying((v) => !v)}
          className="w-7 h-7 rounded-full glass-chip flex items-center justify-center text-cyan-300 hover:border-cyan-400/60 transition-colors"
          title={playing ? 'Pause' : 'Play'}
        >
          {playing ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
        </button>

        {/* Expand to fullscreen */}
        {onExpand && (
          <button
            type="button"
            onClick={onExpand}
            className="w-7 h-7 rounded-full glass-chip flex items-center justify-center text-cyan-300 hover:border-cyan-400/60 transition-colors"
            title="Fullscreen preview"
          >
            <Maximize2 className="w-3 h-3" />
          </button>
        )}
      </div>
    </div>
  );
}
