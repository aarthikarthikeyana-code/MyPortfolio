import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Layers,
  Maximize2,
  Smartphone,
  X,
} from 'lucide-react';
import SpotlightCard from './SpotlightCard';

const FILTERS = ['All', 'MERN / Web', 'Flutter / Mobile', 'Creative Design'];

function ProjectMockupPreview({ project, screenIdx, onSelectScreen, onOpenModal }) {
  const screens = project.screenshots || [];
  const active = screens[screenIdx];

  if (project.mockupType === 'browser') {
    return (
      <div className="relative rounded-2xl bg-gradient-to-br from-[#F5F3FF] via-white to-[#ECFEFF] p-2 shadow-[0_20px_45px_-15px_rgba(104,117,245,0.2)] border border-[#A78BFA]/30">
        <div className="flex items-center justify-between px-2 pb-1.5">
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#FF9B9B]" />
            <span className="w-2 h-2 rounded-full bg-[#A78BFA]" />
            <span className="w-2 h-2 rounded-full bg-[#55DDE0]" />
          </div>
          <span className="font-mono-code text-[9px] text-[#525870] truncate max-w-[160px]">
            {project.liveUrl ? 'whats-app-automations.vercel.app' : project.title}
          </span>
          <span className="text-[9px] font-mono-code text-[#6875F5] font-semibold">WEB</span>
        </div>
        <button
          type="button"
          onClick={() => onOpenModal(project)}
          className="group relative block w-full aspect-[16/10] rounded-xl overflow-hidden bg-white text-left border border-indigo-100"
          aria-label={`Inspect ${project.title}`}
        >
          {active ? (
            <img
              src={active.src}
              alt={`${project.title} - ${active.label}`}
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : null}
          <span className="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-2 right-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#20243A]/85 text-white text-[10px] font-semibold">
            <Maximize2 className="w-3 h-3" /> Preview
          </span>
        </button>
        {screens.length > 1 && (
          <div className="flex items-center gap-1 mt-2 px-1">
            {screens.map((s, idx) => (
              <button
                key={s.src}
                type="button"
                onClick={() => onSelectScreen(idx)}
                aria-label={`Show ${s.label}`}
                className={`h-1 flex-1 rounded-full transition-all ${
                  idx === screenIdx ? 'bg-gradient-to-r from-[#6875F5] to-[#55DDE0]' : 'bg-indigo-100 hover:bg-indigo-200'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  if (project.mockupType === 'gallery') {
    return (
      <div className="grid grid-cols-2 gap-2">
        {screens.slice(0, 4).map((s) => (
          <button
            key={s.src}
            type="button"
            onClick={() => onOpenModal(project)}
            className="group relative aspect-[4/5] rounded-xl overflow-hidden bg-slate-100 border border-slate-200/80"
            aria-label={`Inspect ${s.label}`}
          >
            <img
              src={s.src}
              alt={s.label}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </button>
        ))}
      </div>
    );
  }

  // Pearl-Glass Phone device mockup
  return (
    <div className="flex flex-col items-center">
      <button
        type="button"
        onClick={() => onOpenModal(project)}
        aria-label={`Inspect ${project.title}`}
        className="group relative w-[148px] sm:w-[162px] aspect-[9/19] rounded-[26px] bg-gradient-to-br from-white via-[#F5F3FF] to-[#ECFEFF] p-1.5 border border-[#A78BFA]/35 shadow-[0_22px_45px_-15px_rgba(104,117,245,0.24)] transition-transform duration-300 group-hover:-translate-y-1"
      >
        <div className="w-9 h-1 rounded-full bg-gradient-to-r from-[#A78BFA] to-[#55DDE0] mx-auto my-1" />
        <div className="w-full h-[calc(100%-12px)] rounded-[20px] overflow-hidden bg-white border border-indigo-100/80 flex items-center justify-center">
          {active ? (
            <img
              src={active.src}
              alt={`${project.title} - ${active.label}`}
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="p-3 text-center space-y-2 text-[#20243A]">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6875F5]/15 to-[#55DDE0]/20 border border-[#A78BFA]/35 flex items-center justify-center mx-auto">
                <Smartphone className="w-5 h-5 text-[#6875F5]" />
              </div>
              <p className="font-display text-xs font-bold leading-tight">{project.title}</p>
              <p className="text-[10px] text-[#525870]">Flutter · Python Django</p>
            </div>
          )}
        </div>
      </button>

      {screens.length > 1 && (
        <div className="flex items-center gap-1 mt-3 max-w-[180px] flex-wrap justify-center">
          {screens.slice(0, 8).map((s, idx) => (
            <button
              key={s.src}
              type="button"
              onClick={() => onSelectScreen(idx)}
              aria-label={`Show ${s.label}`}
              className={`h-1.5 rounded-full transition-all ${
                idx === screenIdx ? 'w-4 bg-gradient-to-r from-[#6875F5] to-[#55DDE0]' : 'w-1.5 bg-indigo-200 hover:bg-indigo-300'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project, spanClass, onOpenModal }) {
  const [screenIdx, setScreenIdx] = useState(0);
  const screens = project.screenshots || [];

  return (
    <SpotlightCard className={`${spanClass} p-6 sm:p-7 flex flex-col justify-between gap-6`}>
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-50 border border-slate-200/80 text-[11px] font-semibold text-blue-600">
            <Layers className="w-3 h-3" />
            {project.number} · {project.category}
          </span>
          {screens.length > 0 && (
            <span className="font-mono-code text-[11px] text-slate-400">
              {screens.length} {screens.length === 1 ? 'Screen' : 'Screens'}
            </span>
          )}
        </div>

        <div>
          <h3 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950">
            {project.title}
          </h3>
          <p className="text-xs font-semibold text-violet-600 mt-0.5">{project.subtitle}</p>
          <p className="text-sm text-slate-600 leading-relaxed mt-2.5">{project.description}</p>
        </div>

        {/* Visual Mockup */}
        <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/70 p-4 flex items-center justify-center">
          <div className="w-full">
            <ProjectMockupPreview
              project={project}
              screenIdx={screenIdx}
              onSelectScreen={setScreenIdx}
              onOpenModal={onOpenModal}
            />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-full bg-slate-50 border border-slate-200/80 text-[11px] font-semibold text-slate-700"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-indigo-100/70">
          <button
            type="button"
            onClick={() => onOpenModal(project)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#20243A] hover:text-[#6875F5] transition-colors"
          >
            <span>Inspect Details</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-aurora inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold"
            >
              <span>Live Site</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      </div>
    </SpotlightCard>
  );
}

export default function ProjectsBentoGallery({ projects }) {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const [modalScreenIdx, setModalScreenIdx] = useState(0);
  const reduceMotion = useReducedMotion();

  const filtered = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.category === filter)),
    [filter, projects]
  );

  useEffect(() => {
    setModalScreenIdx(0);
  }, [selected]);

  useEffect(() => {
    if (!selected) return undefined;
    const screens = selected.screenshots || [];
    const onKey = (e) => {
      if (e.key === 'Escape') setSelected(null);
      if (e.key === 'ArrowRight' && screens.length > 1) {
        setModalScreenIdx((i) => (i + 1) % screens.length);
      }
      if (e.key === 'ArrowLeft' && screens.length > 1) {
        setModalScreenIdx((i) => (i - 1 + screens.length) % screens.length);
      }
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selected]);

  return (
    <section id="projects" className="py-24 sm:py-32 bg-[#FAFAFF]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#A78BFA]/35 text-xs font-semibold text-[#6875F5] mb-4 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#6875F5] to-[#55DDE0]" />
              Featured Projects
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-[#20243A] mb-3">
              Selected <span className="aurora-text">Engineering &amp; Design</span> Work
            </h2>
            <p className="text-base text-[#525870]">
              Bento-grid showcase of 9 production mobile, MERN stack, React.js, and digital creative projects.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-white border border-[#A78BFA]/25 shadow-sm self-start lg:self-auto"
          >
            {FILTERS.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f)}
                  className={`relative px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                    active ? 'text-white' : 'text-[#525870] hover:text-[#20243A]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="bento-filter-pill"
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#6875F5] via-[#A78BFA] to-[#55DDE0]"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    />
                  )}
                  <span className="relative z-10">{f}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 12-Column Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {filtered.map((project, idx) => {
            const isHeroPair = filter === 'All' && idx < 2;
            const spanClass = isHeroPair ? 'lg:col-span-6' : 'lg:col-span-4';
            return (
              <ProjectCard
                key={project.id}
                project={project}
                spanClass={spanClass}
                onOpenModal={setSelected}
              />
            );
          })}
        </div>
      </div>

      {/* White-Luxury Project Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelected(null);
            }}
            className="fixed inset-0 z-[100] bg-slate-950/60 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selected.title}
              initial={reduceMotion ? false : { scale: 0.95, y: 16, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={reduceMotion ? undefined : { scale: 0.96, opacity: 0 }}
              className="relative w-full max-w-5xl rounded-3xl bg-white border border-slate-200 p-6 sm:p-9 max-h-[92vh] overflow-y-auto shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="absolute top-5 right-5 w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Left Media */}
                <div className="lg:col-span-6 flex flex-col items-center gap-4">
                  {selected.screenshots && selected.screenshots.length > 0 ? (
                    <>
                      <div
                        className={`w-full rounded-2xl bg-[#F8FAFC] border border-slate-200 p-4 flex items-center justify-center ${
                          selected.mockupType === 'phone' ? 'max-w-[280px]' : ''
                        }`}
                      >
                        <img
                          src={selected.screenshots[modalScreenIdx].src}
                          alt={`${selected.title} - ${selected.screenshots[modalScreenIdx].label}`}
                          className={`rounded-xl shadow-md object-contain ${
                            selected.mockupType === 'phone' ? 'max-h-[420px]' : 'w-full max-h-[360px]'
                          }`}
                        />
                      </div>

                      {selected.screenshots.length > 1 && (
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() =>
                              setModalScreenIdx(
                                (i) => (i - 1 + selected.screenshots.length) % selected.screenshots.length
                              )
                            }
                            aria-label="Previous screen"
                            className="w-9 h-9 rounded-full border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center text-slate-800"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <span className="text-xs font-semibold text-slate-700">
                            {selected.screenshots[modalScreenIdx].label} ({modalScreenIdx + 1}/
                            {selected.screenshots.length})
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setModalScreenIdx((i) => (i + 1) % selected.screenshots.length)
                            }
                            aria-label="Next screen"
                            className="w-9 h-9 rounded-full border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center text-slate-800"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="w-full aspect-[4/3] rounded-2xl bg-[#F8FAFC] border border-slate-200 flex flex-col items-center justify-center p-6 text-center gap-3">
                      <Smartphone className="w-10 h-10 text-blue-600" />
                      <p className="font-display text-lg font-bold text-slate-900">{selected.title}</p>
                      <p className="text-xs text-slate-500">Enterprise mobile application</p>
                    </div>
                  )}
                </div>

                {/* Right Details */}
                <div className="lg:col-span-6 space-y-5">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-xs font-semibold text-blue-700">
                    {selected.subtitle}
                  </span>

                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-950">
                    {selected.title}
                  </h3>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {selected.description}
                  </p>

                  {selected.highlights && selected.highlights.length > 0 && (
                    <ul className="space-y-2">
                      {selected.highlights.map((hl) => (
                        <li key={hl} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="flex flex-wrap gap-2 pt-1">
                    {selected.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {selected.liveUrl && (
                    <div className="pt-2">
                      <a
                        href={selected.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors"
                      >
                        <span>Visit Live Website</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
