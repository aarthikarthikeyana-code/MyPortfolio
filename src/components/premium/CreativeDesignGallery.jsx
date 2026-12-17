import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Palette, Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';

const CATEGORIES = ['All', 'Visa Campaigns', 'Promotional', 'Brand Visuals'];

export default function CreativeDesignGallery({ creatives }) {
  const [category, setCategory] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const reduceMotion = useReducedMotion();

  const filtered = useMemo(
    () => (category === 'All' ? creatives : creatives.filter((c) => c.category === category)),
    [category, creatives]
  );

  useEffect(() => {
    if (lightboxIdx === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((i) => (i + 1) % filtered.length);
      if (e.key === 'ArrowLeft') setLightboxIdx((i) => (i - 1 + filtered.length) % filtered.length);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [lightboxIdx, filtered.length]);

  const activePoster = lightboxIdx !== null ? filtered[lightboxIdx] : null;

  return (
    <section id="creatives" className="py-24 sm:py-32 bg-white border-y border-indigo-100/70">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAFAFF] border border-[#FF9B9B]/40 text-xs font-semibold text-[#6875F5] shadow-sm mb-4">
              <Palette className="w-3.5 h-3.5 text-[#FF9B9B]" />
              Creative Design Gallery
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#20243A] mb-3">
              Posters, <span className="aurora-text">Brand Visuals</span> &amp; Creatives
            </h2>
            <p className="text-base text-[#525870]">
              Social media posters, promotional creatives, branding visuals, and digital marketing designs created for Dream Country Visas and client campaigns.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter creative posters"
            className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-[#FAFAFF] border border-[#A78BFA]/25 shadow-sm self-start lg:self-auto"
          >
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setCategory(cat);
                    setLightboxIdx(null);
                  }}
                  className={`relative px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                    active ? 'text-white' : 'text-[#525870] hover:text-[#20243A]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="creative-filter-pill"
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#A78BFA] via-[#6875F5] to-[#FF9B9B]"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Pinterest-Style Masonry Columns */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-5 space-y-5">
          {filtered.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: (idx % 4) * 0.05 }}
              className="group relative break-inside-avoid block w-full overflow-hidden rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-[0_24px_50px_-15px_rgba(124,58,237,0.22)] transition-all duration-300 text-left"
              aria-label={`Open ${item.title} full-screen`}
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-cyan-300 mb-1">
                  {item.category}
                </span>
                <div className="flex items-center justify-between gap-2 text-white">
                  <span className="text-xs font-bold truncate">{item.title}</span>
                  <Maximize2 className="w-4 h-4 shrink-0" />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Full-Screen Creative Lightbox */}
      <AnimatePresence>
        {activePoster && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setLightboxIdx(null);
            }}
            className="fixed inset-0 z-[110] bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close image preview"
              className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => setLightboxIdx((i) => (i - 1 + filtered.length) % filtered.length)}
              aria-label="Previous creative"
              className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="max-w-3xl max-h-[88vh] flex flex-col items-center gap-3">
              <motion.img
                key={activePoster.src}
                src={activePoster.src}
                alt={activePoster.title}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-h-[78vh] w-auto rounded-2xl shadow-2xl border border-white/15 object-contain"
              />
              <p className="text-xs font-semibold text-slate-200">
                {activePoster.title} · {lightboxIdx + 1}/{filtered.length}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setLightboxIdx((i) => (i + 1) % filtered.length)}
              aria-label="Next creative"
              className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
