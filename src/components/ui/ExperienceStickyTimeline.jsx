import React, { useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { CheckCircle2, ChevronDown } from 'lucide-react';
import BotanicalSpotlightCard from './BotanicalSpotlightCard';

/**
 * 21st.dev-inspired Interactive Sticky Editorial Timeline.
 * - Category filter pills (All Roles / Mobile & Flutter / Web & UI)
 * - Scroll-linked glowing beam traveling down the spine
 * - Click-to-expand interactive role cards (current role open by default)
 * Preserves all exact employment dates, roles, responsibilities, and BitByte app cards.
 */
const FILTERS = ['All Roles', 'Mobile & Flutter', 'Web & UI'];

function matchesFilter(exp, filter) {
  if (filter === 'All Roles') return true;
  const hay = `${exp.role} ${exp.stack.join(' ')}`.toLowerCase();
  if (filter === 'Mobile & Flutter') return hay.includes('flutter') || hay.includes('mobile') || hay.includes('android');
  if (filter === 'Web & UI') return hay.includes('react') || hay.includes('html') || hay.includes('web') || hay.includes('ui');
  return true;
}

export default function ExperienceStickyTimeline({ items }) {
  const containerRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const [filter, setFilter] = useState('All Roles');
  const [openKey, setOpenKey] = useState(items[0] ? `${items[0].company}-${items[0].period}` : '');

  const visibleItems = useMemo(
    () => items.filter((exp) => matchesFilter(exp, filter)),
    [items, filter]
  );

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 72%', 'end 65%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });
  const beamHeight = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

  return (
    <div ref={containerRef} className="space-y-8">
      {/* Interactive Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter career timeline">
          {FILTERS.map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setFilter(f);
                  const nextFirst = items.find((exp) => matchesFilter(exp, f));
                  if (nextFirst) setOpenKey(`${nextFirst.company}-${nextFirst.period}`);
                }}
                className="relative px-4 py-2 rounded-full text-xs font-semibold transition-colors"
                style={{
                  color: active ? '#15160f' : 'var(--muted)',
                  border: `1px solid ${active ? 'transparent' : 'var(--border)'}`,
                  background: active ? 'transparent' : 'var(--surface)',
                }}
              >
                {active && (
                  <motion.span
                    layoutId="exp-filter-pill"
                    className="absolute inset-0 rounded-full"
                    style={{ background: '#eaeddd' }}
                    transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                  />
                )}
                <span className="relative z-10">{f}</span>
              </button>
            );
          })}
        </div>

        <span className="font-mono text-[10px] uppercase tracking-[0.18em]" style={{ color: 'var(--muted2)' }}>
          Click any role to expand details
        </span>
      </div>

      <div className="relative">
        {/* Vertical Spine */}
        <div
          aria-hidden="true"
          className="absolute left-3 md:left-[248px] top-2 bottom-2 w-px"
          style={{ background: 'var(--border)' }}
        >
          <motion.div
            style={{
              height: reduceMotion ? '100%' : beamHeight,
              background: 'linear-gradient(180deg, var(--violet2), var(--amber), var(--neon))',
              boxShadow: '0 0 12px rgba(163, 194, 141, 0.45)',
            }}
            className="w-[2px] -ml-[0.5px] rounded-full"
          />
        </div>

        <div className="space-y-8 md:space-y-10">
          {visibleItems.map((exp, idx) => {
            const itemKey = `${exp.company}-${exp.period}`;
            const isOpen = openKey === itemKey;
            const isCurrent = exp.badge === 'Current Role';

            return (
              <div
                key={itemKey}
                className="relative grid grid-cols-1 md:grid-cols-[224px_1fr] gap-4 md:gap-12 items-start pl-10 md:pl-0"
              >
                {/* Sticky Left Rail */}
                <div className="md:sticky md:top-28 flex flex-col items-start md:items-end md:text-right pr-0 md:pr-6">
                  <div
                    className="font-display text-lg md:text-xl font-extrabold tracking-tight"
                    style={{ color: isOpen || isCurrent ? 'var(--violet2)' : 'var(--ink)' }}
                  >
                    {exp.period}
                  </div>
                  <span
                    className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 rounded-full"
                    style={
                      isCurrent
                        ? { background: 'rgba(122,154,101,0.16)', color: 'var(--em)', border: '1px solid rgba(122,154,101,0.34)' }
                        : { background: 'var(--surface2)', color: 'var(--muted)', border: '1px solid var(--border)' }
                    }
                  >
                    {exp.badge}
                  </span>
                </div>

                {/* Interactive Spine Node */}
                <button
                  type="button"
                  aria-label={`Toggle ${exp.role} details`}
                  onClick={() => setOpenKey(isOpen ? '' : itemKey)}
                  className="absolute left-[6px] md:left-[241px] top-2 w-4 h-4 rounded-full flex items-center justify-center transition-transform hover:scale-125"
                  style={{
                    background: isOpen ? 'var(--violet2)' : 'var(--bg)',
                    border: `2px solid ${isOpen || isCurrent ? 'var(--violet2)' : 'var(--muted2)'}`,
                    boxShadow: isOpen || isCurrent ? '0 0 0 4px rgba(122,154,101,0.22)' : 'none',
                  }}
                >
                  {(isCurrent || isOpen) && (
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ background: isOpen ? '#15160f' : 'var(--violet2)' }}
                    />
                  )}
                </button>

                {/* Right Column: Interactive Expandable Card */}
                <motion.div
                  layout
                  initial={reduceMotion ? false : { opacity: 0, y: 20, x: 14 }}
                  whileInView={{ opacity: 1, y: 0, x: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <BotanicalSpotlightCard className="rounded-2xl overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenKey(isOpen ? '' : itemKey)}
                      aria-expanded={isOpen}
                      className="w-full text-left p-6 sm:p-7 flex items-start justify-between gap-4"
                    >
                      <div>
                        <h3
                          className="font-display text-xl sm:text-2xl font-black mb-1"
                          style={{ color: 'var(--ink)', letterSpacing: '-0.025em' }}
                        >
                          {exp.role}
                        </h3>
                        <p className="text-sm font-semibold" style={{ color: 'var(--violet2)' }}>
                          {exp.company}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 flex-shrink-0 mt-1">
                        <span className="font-mono text-[10px] tracking-widest uppercase hidden sm:inline" style={{ color: 'var(--muted2)' }}>
                          0{idx + 1}
                        </span>
                        <motion.span
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.25 }}
                          className="w-8 h-8 rounded-full flex items-center justify-center"
                          style={{
                            background: isOpen ? '#eaeddd' : 'var(--surface2)',
                            color: isOpen ? '#15160f' : 'var(--muted)',
                            border: '1px solid var(--border)',
                          }}
                        >
                          <ChevronDown className="w-4 h-4" />
                        </motion.span>
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="details"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 sm:px-7 pb-7 pt-0" style={{ borderTop: '1px solid var(--border)' }}>
                            <ul className="space-y-2.5 pt-5 mb-5">
                              {exp.responsibilities.map((r) => (
                                <li key={r} className="flex items-start gap-2.5 text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                                  <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: 'var(--violet2)' }} />
                                  <span>{r}</span>
                                </li>
                              ))}
                            </ul>

                            <div className="flex flex-wrap gap-1.5">
                              {exp.stack.map((tech) => (
                                <span key={tech} className="chip text-[11px]">{tech}</span>
                              ))}
                            </div>

                            {exp.apps && (
                              <div
                                className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5 pt-5"
                                style={{ borderTop: '1px solid var(--border)' }}
                              >
                                {exp.apps.map((app) => (
                                  <motion.div
                                    key={app.name}
                                    whileHover={{ y: -3 }}
                                    className="rounded-xl p-3.5 transition-colors"
                                    style={{ background: 'var(--surface2)', border: '1px solid var(--border)' }}
                                  >
                                    <div className="text-xs font-bold mb-1" style={{ color: 'var(--ink)' }}>{app.name}</div>
                                    <div className="text-[11px] mb-2 leading-relaxed" style={{ color: 'var(--muted)' }}>{app.blurb}</div>
                                    <div className="flex flex-wrap gap-1">
                                      {app.stack.map((t) => (
                                        <span
                                          key={t}
                                          className="text-[9px] font-mono px-1.5 py-0.5 rounded"
                                          style={{
                                            background: 'rgba(122,154,101,0.16)',
                                            color: 'var(--violet2)',
                                            border: '1px solid rgba(122,154,101,0.26)',
                                          }}
                                        >
                                          {t}
                                        </span>
                                      ))}
                                    </div>
                                  </motion.div>
                                ))}
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </BotanicalSpotlightCard>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
