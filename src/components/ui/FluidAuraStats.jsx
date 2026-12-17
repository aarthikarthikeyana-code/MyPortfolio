import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import AnimatedStat from '../AnimatedStat';

/**
 * 21st.dev-inspired Interactive Fluid Aura Stats Grid.
 * Click any stat cell to reveal its verified proof detail directly below.
 * Displays only genuine verified metrics from Aarthi's portfolio.
 */
const METRICS = [
  {
    idx: '01', value: 4, suffix: '+', label: 'Years Experience', sub: '4 yrs 3 mos total',
    detail: '4 Years 3 Months across mobile & web engineering — specializing in Flutter, Dart, React.js, Python Django, and Neon PostgreSQL.',
  },
  {
    idx: '02', value: 5, suffix: '', label: 'Featured Projects', sub: 'Mobile & React web',
    detail: 'ATHIRAI – Timeless Jewels, AGARAM – Supermarket, Track and Trace, Bee My Guest, and Inventory Management System.',
  },
  {
    idx: '03', value: 15, suffix: '', label: 'Core Technologies', sub: 'Flutter, React, Django',
    detail: 'Flutter, Dart, React.js, JavaScript, Python, Django, Neon PostgreSQL, REST APIs, Android, HTML5, CSS3, Git, UI/UX, SQL Server, and Render.',
  },
  {
    idx: '04', value: 5, suffix: '', label: 'Career Roles', sub: '2017 – Present',
    detail: 'BitByte Technologies (Salem), Hubra Digital (Chennai), First QA Systems (2 roles, Chennai), and Glosys Technology Solutions (Chennai).',
  },
  {
    idx: '05', value: 83, suffix: '%', label: 'M.Sc. Distinction', sub: 'Kongu Engg. College',
    detail: 'M.Sc. Software Systems (5-Year Integrated), Kongu Engineering College, Anna University — Graduated 2020 with 83% Distinction.',
  },
];

function AuraCell({ item, index, active, onSelect, reduceMotion }) {
  const glowRef = useRef(null);

  const onMove = (e) => {
    if (reduceMotion || e.pointerType === 'touch' || !glowRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    glowRef.current.style.opacity = '1';
    glowRef.current.style.background = `radial-gradient(280px circle at ${x}px ${y}px, rgba(163,194,141,0.26), rgba(216,184,120,0.1) 45%, transparent 72%)`;
  };

  const onLeave = () => {
    if (glowRef.current) glowRef.current.style.opacity = '0';
  };

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      aria-pressed={active}
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, delay: reduceMotion ? 0 : index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden text-left p-6 sm:p-7 flex flex-col justify-between min-h-[156px] transition-colors cursor-pointer"
      style={{
        background: active ? 'rgba(122, 154, 101, 0.14)' : 'var(--surface)',
        borderRight: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{ opacity: 0 }}
      />
      <div className="relative z-10 flex items-center justify-between mb-6 w-full">
        <span className="font-mono text-[10px] tracking-[0.22em]" style={{ color: active ? 'var(--amber)' : 'var(--violet2)' }}>
          {item.idx}
        </span>
        <span
          className="w-2 h-2 rounded-full transition-transform"
          style={{
            background: active ? 'var(--amber)' : 'var(--violet2)',
            transform: active ? 'scale(1.3)' : 'scale(1)',
            opacity: active ? 1 : 0.6,
          }}
        />
      </div>
      <div className="relative z-10">
        <AnimatedStat value={item.value} suffix={item.suffix} color="var(--ink)" />
        <div className="text-xs font-bold mt-2" style={{ color: 'var(--ink)' }}>{item.label}</div>
        <div className="text-[10px] font-mono mt-0.5" style={{ color: 'var(--muted)' }}>{item.sub}</div>
      </div>
    </motion.button>
  );
}

export default function FluidAuraStats() {
  const reduceMotion = useReducedMotion();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = METRICS[selectedIdx];

  return (
    <div className="space-y-4">
      <div
        className="rounded-3xl overflow-hidden grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
        style={{
          borderTop: '1px solid var(--border)',
          borderLeft: '1px solid var(--border)',
        }}
      >
        {METRICS.map((item, i) => (
          <AuraCell
            key={item.idx}
            item={item}
            index={i}
            active={selectedIdx === i}
            onSelect={() => setSelectedIdx(i)}
            reduceMotion={reduceMotion}
          />
        ))}
      </div>

      {/* Interactive Proof Detail Drawer */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.idx}
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
          style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
          }}
        >
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] px-2.5 py-1 rounded-full flex-shrink-0"
              style={{ background: 'rgba(122,154,101,0.16)', color: 'var(--violet2)', border: '1px solid rgba(122,154,101,0.3)' }}>
              {current.idx} · {current.label}
            </span>
            <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
              {current.detail}
            </p>
          </div>
          <span className="font-mono text-[9px] uppercase tracking-widest flex-shrink-0" style={{ color: 'var(--muted2)' }}>
            Click any stat
          </span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
