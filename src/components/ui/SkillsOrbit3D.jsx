import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Smartphone, Code2, Server, Database, Palette, Wrench,
  Layers, Globe, Terminal, GitBranch, Cloud, Sparkles,
} from 'lucide-react';

/**
 * Interactive 3D Orbit Skills Section.
 * Uses CSS 3D perspective rings + Framer Motion (lightweight, GPU-smooth, zero WebGL overhead).
 * Displays Aarthi's exact 15 core technologies with category filters & hover detail card.
 * No invented skill percentages.
 */
const SKILL_ITEMS = [
  { name: 'Flutter',         cat: 'Mobile',       ring: 1, icon: Smartphone, color: '#a3c28d', desc: 'Cross-platform Android UI, reusable widgets, responsive layouts & production app builds.' },
  { name: 'Dart',            cat: 'Mobile',       ring: 1, icon: Code2,      color: '#d8b878', desc: 'Typed state logic, async REST integrations, clean architecture & modular services.' },
  { name: 'Android',         cat: 'Mobile',       ring: 1, icon: Smartphone, color: '#8fb379', desc: 'End-to-end Android applications including HRMS, Agaram, Billing, E-Commerce & ATHIRAI.' },
  { name: 'React.js',        cat: 'Frontend',     ring: 1, icon: Layers,     color: '#eaeddd', desc: 'Interactive web interfaces, reusable components, dynamic filters & modern motion UI.' },
  { name: 'JavaScript',      cat: 'Frontend',     ring: 2, icon: Terminal,   color: '#d8b878', desc: 'ES6+, DOM interactivity, API consumption, async flows & front-end engineering.' },
  { name: 'HTML5',           cat: 'Frontend',     ring: 2, icon: Globe,      color: '#a3c28d', desc: 'Semantic, accessible markup and pixel-accurate editorial & marketing page structures.' },
  { name: 'CSS3',            cat: 'Frontend',     ring: 2, icon: Palette,    color: '#8fb379', desc: 'Responsive layouts, Flexbox/Grid, glassmorphism, fluid typography & CSS 3D transforms.' },
  { name: 'Python',          cat: 'Backend & DB', ring: 1, icon: Terminal,   color: '#d8b878', desc: 'Backend scripting, business logic, data modeling & API service development.' },
  { name: 'Django',          cat: 'Backend & DB', ring: 1, icon: Server,     color: '#a3c28d', desc: 'Scalable REST APIs powering mobile HRMS, supermarket, billing & e-commerce apps.' },
  { name: 'REST APIs',       cat: 'Backend & DB', ring: 2, icon: Globe,      color: '#eaeddd', desc: 'JSON serialization, auth flows, Dio/HTTP integration & endpoint testing with Postman.' },
  { name: 'Neon PostgreSQL', cat: 'Backend & DB', ring: 2, icon: Database,   color: '#8fb379', desc: 'Serverless relational cloud database for production Flutter & Django applications.' },
  { name: 'SQL Server',      cat: 'Backend & DB', ring: 2, icon: Database,   color: '#a3c28d', desc: 'Relational queries, schema design & backend persistence in enterprise apps.' },
  { name: 'UI/UX',           cat: 'Tools & UI',   ring: 2, icon: Palette,    color: '#eaeddd', desc: 'Wireframing, clean hierarchy, recruiter-friendly layouts & mobile-first usability.' },
  { name: 'Git',             cat: 'Tools & UI',   ring: 2, icon: GitBranch,  color: '#d8b878', desc: 'Version control, feature branching, GitHub collaboration & release workflows.' },
  { name: 'Render',          cat: 'Tools & UI',   ring: 2, icon: Cloud,      color: '#8fb379', desc: 'Cloud deployment & hosting for Django backend APIs and live production services.' },
];

const CATEGORIES = ['All', 'Mobile', 'Frontend', 'Backend & DB', 'Tools & UI'];

export default function SkillsOrbit3D() {
  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState(SKILL_ITEMS[0]);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  const filtered = useMemo(
    () => (category === 'All' ? SKILL_ITEMS : SKILL_ITEMS.filter(s => s.cat === category)),
    [category]
  );

  const innerRing = useMemo(() => SKILL_ITEMS.filter(s => s.ring === 1), []);
  const outerRing = useMemo(() => SKILL_ITEMS.filter(s => s.ring === 2), []);

  const isHighlighted = (skill) => category === 'All' || skill.cat === category;

  return (
    <div className="space-y-8">
      {/* Category filter pills */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
          {CATEGORIES.map(cat => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setCategory(cat);
                  const first = cat === 'All' ? SKILL_ITEMS[0] : SKILL_ITEMS.find(s => s.cat === cat);
                  if (first) setSelected(first);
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
                    layoutId="skill-orbit-tab"
                    className="absolute inset-0 rounded-full"
                    style={{ background: '#eaeddd' }}
                    transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setPaused(p => !p)}
          className="text-[11px] font-mono px-3 py-1.5 rounded-full transition-colors"
          style={{
            color: 'var(--muted)',
            background: 'var(--surface)',
            border: '1px solid var(--border)',
          }}
        >
          {paused ? 'Resume Orbit' : 'Pause Orbit'}
        </button>
      </div>

      {/* Main layout: 3D Orbit Stage + Interactive Skill Detail Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* 3D Orbit Stage */}
        <motion.div
          whileHover={reduceMotion ? undefined : { rotateX: 8, rotateY: -6 }}
          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
          className="lg:col-span-7 relative rounded-3xl overflow-hidden flex items-center justify-center"
          style={{
            minHeight: '420px',
            background: 'radial-gradient(ellipse at 50% 50%, rgba(122,154,101,0.16), rgba(15,18,17,0.88) 62%, var(--surface) 100%)',
            border: '1px solid var(--border)',
            perspective: '1100px',
            transformStyle: 'preserve-3d',
          }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Ambient center glow */}
          <div
            className="absolute w-44 h-44 rounded-full pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(216,184,120,0.22), rgba(122,154,101,0.08) 55%, transparent 72%)',
              filter: 'blur(18px)',
            }}
          />

          {/* Center Core */}
          <motion.div
            animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative z-20 w-24 h-24 sm:w-28 sm:h-28 rounded-full flex flex-col items-center justify-center text-center shadow-2xl"
            style={{
              background: 'radial-gradient(circle at 35% 30%, rgba(234,237,221,0.22), rgba(24,29,26,0.92))',
              border: '1px solid rgba(234,237,221,0.34)',
              backdropFilter: 'blur(14px)',
            }}
          >
            <Sparkles className="w-4 h-4 mb-1" style={{ color: 'var(--amber)' }} />
            <span className="font-display font-bold text-xs tracking-wide" style={{ color: 'var(--ink)' }}>
              {selected.name}
            </span>
            <span className="font-mono text-[9px] uppercase tracking-widest mt-0.5" style={{ color: 'var(--muted)' }}>
              {selected.cat}
            </span>
          </motion.div>

          {/* Inner 3D Ring */}
          <motion.div
            animate={reduceMotion || paused ? undefined : { rotate: 360 }}
            transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: '240px',
              height: '240px',
              border: '1px dashed rgba(163,194,141,0.3)',
              transformStyle: 'preserve-3d',
            }}
          >
            {innerRing.map((skill, idx) => {
              const angle = (idx / innerRing.length) * Math.PI * 2;
              const radius = 120;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;
              const active = selected.name === skill.name;
              const lit = isHighlighted(skill);
              const Icon = skill.icon;

              return (
                <motion.button
                  key={skill.name}
                  type="button"
                  onClick={() => setSelected(skill)}
                  onMouseEnter={() => setSelected(skill)}
                  animate={reduceMotion || paused ? undefined : { rotate: -360 }}
                  transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                  style={{
                    position: 'absolute',
                    left: `calc(50% + ${x}px - 22px)`,
                    top: `calc(50% + ${y}px - 22px)`,
                    width: '44px',
                    height: '44px',
                    opacity: lit ? 1 : 0.28,
                    background: active ? '#eaeddd' : 'rgba(24,29,26,0.92)',
                    border: `1px solid ${active ? '#eaeddd' : 'rgba(234,237,221,0.22)'}`,
                    color: active ? '#15160f' : skill.color,
                    boxShadow: active ? '0 0 22px rgba(234,237,221,0.45)' : '0 8px 20px rgba(0,0,0,0.35)',
                  }}
                  title={skill.name}
                  aria-label={skill.name}
                  className="pointer-events-auto rounded-full flex items-center justify-center transition-all hover:scale-110"
                >
                  <Icon className="w-4 h-4" />
                </motion.button>
              );
            })}
          </motion.div>

          {/* Outer 3D Ring */}
          <motion.div
            animate={reduceMotion || paused ? undefined : { rotate: -360 }}
            transition={{ duration: 54, repeat: Infinity, ease: 'linear' }}
            className="absolute rounded-full pointer-events-none hidden sm:block"
            style={{
              width: '360px',
              height: '360px',
              border: '1px solid rgba(234,237,221,0.12)',
              transformStyle: 'preserve-3d',
            }}
          >
            {outerRing.map((skill, idx) => {
              const angle = (idx / outerRing.length) * Math.PI * 2;
              const radius = 180;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;
              const active = selected.name === skill.name;
              const lit = isHighlighted(skill);
              const Icon = skill.icon;

              return (
                <motion.button
                  key={skill.name}
                  type="button"
                  onClick={() => setSelected(skill)}
                  onMouseEnter={() => setSelected(skill)}
                  animate={reduceMotion || paused ? undefined : { rotate: 360 }}
                  transition={{ duration: 54, repeat: Infinity, ease: 'linear' }}
                  style={{
                    position: 'absolute',
                    left: `calc(50% + ${x}px - 20px)`,
                    top: `calc(50% + ${y}px - 20px)`,
                    width: '40px',
                    height: '40px',
                    opacity: lit ? 1 : 0.24,
                    background: active ? '#eaeddd' : 'rgba(15,18,17,0.9)',
                    border: `1px solid ${active ? '#eaeddd' : 'rgba(234,237,221,0.18)'}`,
                    color: active ? '#15160f' : skill.color,
                    boxShadow: active ? '0 0 20px rgba(234,237,221,0.38)' : '0 6px 16px rgba(0,0,0,0.32)',
                  }}
                  title={skill.name}
                  aria-label={skill.name}
                  className="pointer-events-auto rounded-full flex items-center justify-center transition-all hover:scale-110"
                >
                  <Icon className="w-3.5 h-3.5" />
                </motion.button>
              );
            })}
          </motion.div>

          <span
            className="absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-[0.2em] uppercase whitespace-nowrap"
            style={{ color: 'var(--muted2)' }}
          >
            Hover or click any node to inspect
          </span>
        </motion.div>

        {/* Right Column: Active Skill Detail + Staggered Skill Pills */}
        <div className="lg:col-span-5 space-y-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={selected.name}
              initial={reduceMotion ? false : { opacity: 0, y: 12, rotateX: -6 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -10, rotateX: 6 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl p-6"
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                transformPerspective: 900,
              }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center"
                  style={{
                    background: 'rgba(122,154,101,0.16)',
                    border: '1px solid rgba(122,154,101,0.3)',
                    color: 'var(--violet2)',
                  }}
                >
                  <selected.icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest" style={{ color: 'var(--amber)' }}>
                    {selected.cat}
                  </div>
                  <h3 className="font-display text-xl font-black" style={{ color: 'var(--ink)' }}>
                    {selected.name}
                  </h3>
                </div>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                {selected.desc}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Staggered interactive chip grid */}
          <div className="flex flex-wrap gap-2">
            {filtered.map((skill, i) => {
              const active = selected.name === skill.name;
              const Icon = skill.icon;
              return (
                <motion.button
                  key={skill.name}
                  type="button"
                  initial={reduceMotion ? false : { opacity: 0, y: 10, scale: 0.94 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.32, delay: i * 0.025 }}
                  whileHover={{ y: -2, scale: 1.03 }}
                  onClick={() => setSelected(skill)}
                  onMouseEnter={() => setSelected(skill)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-colors"
                  style={{
                    background: active ? '#eaeddd' : 'var(--surface)',
                    color: active ? '#15160f' : 'var(--ink2)',
                    border: `1px solid ${active ? '#eaeddd' : 'var(--border)'}`,
                  }}
                >
                  <Icon className="w-3.5 h-3.5" style={{ color: active ? '#15160f' : 'var(--violet2)' }} />
                  <span>{skill.name}</span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
