import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Code2, Maximize2, Monitor, Smartphone, X } from 'lucide-react';

export default function InteractiveProjectShowcase({ projects, onOpen }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [screenIndex, setScreenIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0, px: 0, py: 0 });
  const reduceMotion = useReducedMotion();
  const project = projects[activeIndex];
  const screenshots = project.screenshots || [];
  const screenshot = screenshots[screenIndex];
  const accent = project.accent || '#7546E8';

  useEffect(() => {
    setScreenIndex(0);
    setExpanded(false);
    setTilt({ x: 0, y: 0, px: 0, py: 0 });
  }, [activeIndex]);

  useEffect(() => {
    if (!expanded) return undefined;
    const onKeyDown = event => {
      if (event.key === 'Escape') setExpanded(false);
      if (event.key === 'ArrowRight' && screenshots.length > 1) setScreenIndex(i => (i + 1) % screenshots.length);
      if (event.key === 'ArrowLeft' && screenshots.length > 1) setScreenIndex(i => (i - 1 + screenshots.length) % screenshots.length);
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [expanded, screenshots.length]);

  const selectProject = index => setActiveIndex((index + projects.length) % projects.length);
  const handlePointerMove = event => {
    if (reduceMotion || event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: ny * -14,
      y: nx * 16,
      px: nx * -10,
      py: ny * -10,
    });
  };

  return (
    <div className="interactive-showcase" style={{ '--showcase-accent': accent }}>
      <div className="showcase-project-picker" role="group" aria-label="Choose a portfolio project">
        {projects.map((item, index) => (
          <button key={item.id} type="button" aria-pressed={activeIndex === index}
            className={`showcase-project-tab ${activeIndex === index ? 'is-active' : ''}`}
            onClick={() => selectProject(index)} style={{ '--tab-accent': item.accent || '#7546E8' }}>
            <span className="showcase-tab-index">{String(index + 1).padStart(2, '0')}</span>
            <span>{item.title.replace(/^ATHIRAI\s*[–-]\s*/i, '')}</span>
            {activeIndex === index && <motion.i layoutId="active-project-tab" className="showcase-tab-glow" />}
          </button>
        ))}
      </div>

      <div className="showcase-stage" style={{ background: `radial-gradient(ellipse at 76% 35%,${accent}24,transparent 46%),linear-gradient(135deg,#0d110e 0%,#07080a 65%,#0f1411 100%)` }}>
        <div className="showcase-stage-grid" />
        <div className="showcase-stage-orb" />
        <div className="showcase-stage-topline">
          <span><i /> SELECTED PROJECT</span>
          <span>{String(activeIndex + 1).padStart(2, '0')} <b>/</b> {String(projects.length).padStart(2, '0')}</span>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={project.id} className="showcase-stage-content"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: reduceMotion ? 0 : 0.28 }}>
            <div className="showcase-copy">
              <p className="showcase-eyebrow" style={{ color: accent }}>{project.subtitle}</p>
              <h3>{project.title}</h3>
              <p className="showcase-description">{project.description}</p>
              <div className="showcase-stack" aria-label="Technology stack">
                {project.stack.map(technology => <span key={technology}>{technology}</span>)}
              </div>
              <div className="showcase-actions">
                <button type="button" className="showcase-primary-action" onClick={() => onOpen(project)}>
                  Explore project <ArrowUpRight size={16} />
                </button>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="showcase-primary-action"
                    style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', border: `1px solid ${accent}55` }}
                  >
                    Live App <ArrowUpRight size={16} />
                  </a>
                )}
                <div className="showcase-stepper" aria-label="Project navigation">
                  <button type="button" aria-label="Previous project" onClick={() => selectProject(activeIndex - 1)}><ArrowLeft size={17} /></button>
                  <button type="button" aria-label="Next project" onClick={() => selectProject(activeIndex + 1)}><ArrowRight size={17} /></button>
                </div>
              </div>
            </div>

            <div className="showcase-device-column">
              <div className="showcase-device-halo" />
              <motion.button type="button" className={`showcase-device ${project.device === 'laptop' ? 'is-laptop' : 'is-phone'}`}
                disabled={!screenshot}
                onClick={() => screenshot && setExpanded(true)}
                onPointerMove={handlePointerMove} onPointerLeave={() => setTilt({ x: 0, y: 0, px: 0, py: 0 })}
                animate={{ rotateX: tilt.x, rotateY: tilt.y, y: reduceMotion ? 0 : [0, -7, 0] }}
                transition={{ rotateX: { type: 'spring', stiffness: 140, damping: 18 }, rotateY: { type: 'spring', stiffness: 140, damping: 18 }, y: reduceMotion ? { duration: 0 } : { duration: 5, repeat: Infinity, ease: 'easeInOut' } }}
                style={{ '--device-accent': accent, transformStyle: 'preserve-3d' }} aria-label={screenshot ? `Expand ${screenshot.label} screenshot` : `${project.title} visual preview`}>
                {screenshot ? (
                  <motion.img
                    src={screenshot.src}
                    alt={`${project.title}: ${screenshot.label}`}
                    loading="lazy"
                    animate={{ x: tilt.px, y: tilt.py, scale: tilt.px || tilt.py ? 1.06 : 1 }}
                    transition={{ type: 'spring', stiffness: 180, damping: 22 }}
                  />
                ) : (
                  <span className="showcase-no-screenshot">
                    <span className="showcase-no-screenshot-icon" style={{ color: accent }}>{project.device === 'laptop' ? <Monitor /> : <Smartphone />}</span>
                    <strong>{project.title}</strong>
                    <small>Project preview</small>
                    <small className="showcase-no-screenshot-note">Screenshots not available</small>
                  </span>
                )}
                {screenshot && <span className="showcase-expand-hint"><Maximize2 size={14} /> Expand screen</span>}
              </motion.button>

              {screenshots.length > 0 ? (
                <div className="showcase-screens" aria-label="Choose a project screenshot">
                  {screenshots.map((item, index) => (
                    <button key={item.src} type="button" aria-label={`Show ${item.label}`} aria-pressed={screenIndex === index}
                      className={screenIndex === index ? 'is-active' : ''} onClick={() => setScreenIndex(index)}>
                      <img src={item.src} alt="" loading="lazy" />
                    </button>
                  ))}
                  <span>{screenshot?.label}</span>
                </div>
              ) : (
                <p className="showcase-missing-note"><Code2 size={13} /> No screenshots were included for this project</p>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {expanded && screenshot && (
          <motion.div className="showcase-lightbox" role="dialog" aria-modal="true" aria-label={`${project.title} screenshot`}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={event => { if (event.target === event.currentTarget) setExpanded(false); }}>
            <button type="button" className="showcase-lightbox-close" aria-label="Close screenshot" onClick={() => setExpanded(false)}><X /></button>
            {screenshots.length > 1 && <button type="button" className="showcase-lightbox-arrow left" aria-label="Previous screenshot" onClick={() => setScreenIndex(i => (i - 1 + screenshots.length) % screenshots.length)}><ArrowLeft /></button>}
            <motion.img key={screenshot.src} src={screenshot.src} alt={`${project.title}: ${screenshot.label}`} initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} />
            {screenshots.length > 1 && <button type="button" className="showcase-lightbox-arrow right" aria-label="Next screenshot" onClick={() => setScreenIndex(i => (i + 1) % screenshots.length)}><ArrowRight /></button>}
            <span className="showcase-lightbox-caption">{project.title} <i /> {screenshot.label} · {screenIndex + 1}/{screenshots.length}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
