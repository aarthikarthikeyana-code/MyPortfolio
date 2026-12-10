import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Maximize2, Image,
} from 'lucide-react';

/* ─────────────────────────────────────────────────────────────
   LIGHTBOX
   Full-screen overlay with zoom, prev/next, keyboard nav, counter
───────────────────────────────────────────────────────────── */
function Lightbox({ screenshots, initialIndex, onClose }) {
  const [idx, setIdx]     = useState(initialIndex);
  const [zoom, setZoom]   = useState(1);
  const [loaded, setLoaded] = useState(false);
  const count = screenshots.length;

  const prev = useCallback(() => { setZoom(1); setLoaded(false); setIdx(i => (i - 1 + count) % count); }, [count]);
  const next = useCallback(() => { setZoom(1); setLoaded(false); setIdx(i => (i + 1) % count); }, [count]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape')      onClose();
      if (e.key === 'ArrowLeft')   prev();
      if (e.key === 'ArrowRight')  next();
      if (e.key === '+')           setZoom(z => Math.min(z + 0.25, 3));
      if (e.key === '-')           setZoom(z => Math.max(z - 0.25, 0.5));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, prev, next]);

  /* lock body scroll */
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const cur = screenshots[idx];

  return (
    <AnimatePresence>
      <motion.div
        key="lightbox-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-[200] flex flex-col items-center justify-center"
        style={{ background: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(14px)' }}
        onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      >
        {/* Top bar */}
        <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-5 py-3 z-10"
          style={{ background: 'rgba(8,11,22,0.75)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <div className="text-sm font-bold text-white">{cur.label}</div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-muted">{idx + 1} / {count}</span>
            <button onClick={() => setZoom(z => Math.max(z - 0.25, 0.5))}
              className="w-8 h-8 rounded-lg glass-chip flex items-center justify-center text-muted hover:text-neon transition-colors">
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-xs font-mono text-muted min-w-[3rem] text-center">{Math.round(zoom * 100)}%</span>
            <button onClick={() => setZoom(z => Math.min(z + 0.25, 3))}
              className="w-8 h-8 rounded-lg glass-chip flex items-center justify-center text-muted hover:text-neon transition-colors">
              <ZoomIn className="w-4 h-4" />
            </button>
            <button onClick={onClose}
              className="w-8 h-8 rounded-lg glass-chip flex items-center justify-center text-muted hover:text-white transition-colors ml-1">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Image */}
        <div className="relative flex items-center justify-center w-full h-full pt-12 pb-16 px-14 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.22 }}
              className="flex items-center justify-center"
              style={{ transform: `scale(${zoom})`, transformOrigin: 'center', transition: 'transform 0.2s ease' }}
            >
              {!loaded && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full border-2 border-primary/30 border-t-primary animate-spin" />
                </div>
              )}
              <img
                src={cur.src}
                alt={cur.label}
                onLoad={() => setLoaded(true)}
                className="max-h-[calc(100vh-7rem)] max-w-full object-contain rounded-2xl shadow-2xl"
                style={{ opacity: loaded ? 1 : 0, transition: 'opacity 0.3s ease' }}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Prev / Next */}
        {count > 1 && (
          <>
            <button onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full glass-chip flex items-center justify-center text-white hover:text-neon hover:border-neon/50 transition-colors z-10">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full glass-chip flex items-center justify-center text-white hover:text-neon hover:border-neon/50 transition-colors z-10">
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        {/* Thumbnail strip */}
        {count > 1 && (
          <div className="absolute bottom-0 left-0 right-0 flex items-center justify-center gap-2 px-4 py-3 z-10"
            style={{ background: 'rgba(8,11,22,0.75)', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
            {screenshots.map((s, i) => (
              <button key={s.label} onClick={() => { setZoom(1); setLoaded(false); setIdx(i); }}
                className={`flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all ${i === idx ? 'border-neon shadow-glowNeon' : 'border-white/15 opacity-50 hover:opacity-80'}`}
                style={{ width: '44px', height: '78px' }}>
                <img src={s.src} alt={s.label} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

/* ─────────────────────────────────────────────────────────────
   SCREENSHOT GALLERY
   Horizontal scroll strip with large phone-frame cards
   Each card shows the screenshot directly — no canvas wrapper
───────────────────────────────────────────────────────────── */
export default function ScreenshotGallery({
  screenshots = [],
  accentColor = '#7657FF',
  accentColor2 = '#00D5FF',
  deviceType = 'phone',      // 'phone' | 'laptop'
}) {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  if (!screenshots || screenshots.length === 0) return null;

  const isPhone = deviceType === 'phone';

  return (
    <>
      {/* Gallery strip */}
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 inset-y-0 w-8 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, rgba(8,11,22,0.8), transparent)' }} />
        <div className="absolute right-0 inset-y-0 w-8 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, rgba(8,11,22,0.8), transparent)' }} />

        <div className="flex gap-4 overflow-x-auto no-scrollbar py-2 px-1">
          {screenshots.map((shot, i) => (
            <motion.button
              key={shot.label}
              type="button"
              initial={{ opacity: 0, y: 16, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4, scale: 1.03 }}
              onClick={() => setLightboxIndex(i)}
              className="flex-shrink-0 group relative focus:outline-none"
              aria-label={`View ${shot.label}`}
            >
              {/* Phone / laptop bezel */}
              <div
                className="relative rounded-[1.6rem] overflow-hidden shadow-2xl"
                style={{
                  width: isPhone ? '130px' : '220px',
                  padding: '5px',
                  background: `linear-gradient(145deg, ${accentColor}, ${accentColor2}50)`,
                  boxShadow: `0 0 30px -8px ${accentColor}60`,
                }}
              >
                <div className={`rounded-[1.3rem] overflow-hidden bg-black ${isPhone ? 'aspect-[9/19.5]' : 'aspect-[16/10]'}`}>
                  <img
                    src={shot.src}
                    alt={shot.label}
                    loading="lazy"
                    className="w-full h-full object-cover"
                    onError={e => { e.target.style.display = 'none'; }}
                  />
                </div>
                {/* Home bar */}
                {isPhone && (
                  <div className="flex justify-center mt-1 pb-1">
                    <div className="w-10 h-1 rounded-full bg-white/20" />
                  </div>
                )}
              </div>

              {/* Label + zoom hint */}
              <div className="mt-2 text-center">
                <span className="text-[10px] font-mono font-bold text-muted group-hover:text-neon transition-colors block">
                  {shot.label}
                </span>
              </div>

              {/* Hover zoom overlay */}
              <div className="absolute inset-0 rounded-[1.8rem] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-9 h-9 rounded-full flex items-center justify-center"
                  style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)' }}>
                  <Maximize2 className="w-4 h-4 text-white" />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          screenshots={screenshots}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </>
  );
}
