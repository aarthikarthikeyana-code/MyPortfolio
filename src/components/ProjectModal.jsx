import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, Pause, Layers, CheckCircle2, Smartphone, Monitor, ExternalLink } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  const [screenIdx, setScreenIdx] = useState(0);
  const [autoPlaySeq, setAutoPlaySeq] = useState(true);

  useEffect(() => {
    setScreenIdx(0);
    setAutoPlaySeq(true);
  }, [project]);

  useEffect(() => {
    if (!project || !autoPlaySeq || !project.screenshots || project.screenshots.length <= 1) return;
    const id = setInterval(() => {
      setScreenIdx((prev) => (prev + 1) % project.screenshots.length);
    }, 2800);
    return () => clearInterval(id);
  }, [project, autoPlaySeq]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!project) return null;

  const isAthirai = project.id === 'athirai';
  const isAgaram = project.id === 'agaram';
  const isWhatsapp = project.id === 'whatsapp-automation';
  const isDarkTheme = isAthirai || isAgaram || isWhatsapp;
  const isLaptop = project.device === 'laptop';
  const hasScreenshots = project.screenshots && project.screenshots.length > 0;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
        className="fixed inset-0 z-[85] bg-black/70 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      >
        <motion.div
          initial={{ scale: 0.94, y: 18, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.96, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className={`relative w-full max-w-5xl rounded-3xl p-6 sm:p-8 max-h-[92vh] overflow-y-auto shadow-2xl`}
          style={isAthirai
            ? { background:'linear-gradient(135deg,#04241a,#073828)', border:'1px solid rgba(212,175,55,0.5)', color:'#fff' }
            : isAgaram || isWhatsapp
            ? { background:'linear-gradient(135deg,#031f1b,#063733)', border:'1px solid rgba(34,197,94,0.45)', color:'#fff' }
            : { background:'rgba(255,255,255,0.95)', border:'1px solid rgba(112,40,245,0.2)', color:'#111638', backdropFilter:'blur(20px)' }
          }
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
            className={`absolute top-5 right-5 w-10 h-10 rounded-full flex items-center justify-center transition-colors bg-white/10 text-white hover:bg-white/20`}
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Original Media / Video / Animated Screen Sequence */}
            <div className="lg:col-span-5 flex flex-col items-center">
              {project.video ? (
                <video
                  src={project.video}
                  controls
                  autoPlay
                  loop
                  playsInline
                  className="w-full max-h-[440px] rounded-2xl border border-purple-200 shadow-xl bg-black"
                />
              ) : hasScreenshots ? (
                <div className="flex flex-col items-center gap-3 w-full">
                  <div
                    className={`relative shadow-2xl ${
                      isLaptop
                        ? 'w-full max-w-[460px] aspect-[16/10] rounded-2xl p-2 bg-gradient-to-br from-slate-800 via-slate-900 to-black border border-white/15'
                        : `w-[220px] sm:w-[260px] aspect-[.451] rounded-[34px] p-2 ${
                            isAthirai
                              ? 'bg-gradient-to-br from-[#f3d678] via-[#d4af37] to-[#7c5d12]'
                              : 'bg-gradient-to-br from-slate-700 to-slate-900'
                          }`
                    }`}
                  >
                    <div className={`w-full h-full overflow-hidden bg-black ${isLaptop ? 'rounded-xl' : 'rounded-[28px]'}`}>
                      <img
                        src={project.screenshots[screenIdx].src}
                        alt={`${project.title} - ${project.screenshots[screenIdx].label}`}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-2">
                    {project.screenshots.map((scr, idx) => (
                      <button
                        key={scr.label}
                        type="button"
                        onClick={() => {
                          setAutoPlaySeq(false);
                          setScreenIdx(idx);
                        }}
                        className={`px-3 py-1.5 rounded-full text-[11px] font-mono transition-all ${
                          screenIdx === idx
                            ? 'bg-[#d4af37] text-[#03150e] font-bold'
                            : 'bg-white/10 text-slate-200 border border-white/20 hover:border-white/50'
                        }`}
                      >
                        {scr.label}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setAutoPlaySeq((v) => !v)}
                      className="p-1.5 rounded-full bg-white/10 text-white hover:bg-white/20"
                      title={autoPlaySeq ? 'Pause Sequence' : 'Play Sequence'}
                    >
                      {autoPlaySeq ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              ) : (
                <div
                  className={`w-full aspect-[4/3] rounded-2xl flex flex-col items-center justify-center p-6 text-center gap-3 ${
                    isAgaram
                      ? 'bg-[#021a16] border border-emerald-400/30'
                      : 'bg-[#F7F5FF] border border-purple-200'
                  }`}
                >
                  {project.device === 'laptop' ? (
                    <Monitor className="w-12 h-12 text-primary" />
                  ) : (
                    <Smartphone className={`w-12 h-12 ${isAgaram ? 'text-cyan-400' : 'text-primary'}`} />
                  )}
                  <p className="font-display text-lg font-bold">{project.title}</p>
                  <p className={`text-xs font-mono ${isAgaram ? 'text-emerald-200' : 'text-muted'}`}>
                    {project.subtitle}
                  </p>
                </div>
              )}
            </div>

            {/* Right: Project Details */}
            <div className="lg:col-span-7 space-y-5">
              <div
                className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[11px] font-mono uppercase tracking-widest ${
                  isAthirai
                    ? 'bg-[#d4af37]/15 text-[#f6e29c] border border-[#d4af37]/40'
                    : isAgaram
                    ? 'bg-cyan-400/15 text-cyan-300 border border-cyan-400/40'
                    : 'bg-primary/15 text-neon border border-primary/40'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>{project.subtitle}</span>
              </div>

              <h3
                className={`text-3xl sm:text-4xl font-extrabold ${
                  isAthirai ? 'font-heritage text-[#f6e29c]' : 'font-display'
                }`}
              >
                {project.title}
              </h3>

              <p
                className={`text-sm sm:text-base leading-relaxed ${
                  isDarkTheme ? 'text-slate-200' : 'text-muted'
                }`}
              >
                {project.description}
              </p>

              <div className="space-y-2 pt-1">
                {project.highlights.map((hl) => (
                  <div key={hl} className="flex items-center gap-2.5 text-sm">
                    <CheckCircle2
                      className="w-4 h-4 flex-shrink-0"
                      style={{ color: project.accent }}
                    />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <p className="font-mono text-xs uppercase tracking-widest opacity-70 mb-2.5">
                  Technology Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-mono ${
                        isDarkTheme
                          ? 'bg-white/10 text-white border border-white/20'
                          : 'bg-primary/15 text-white border border-primary/35 font-semibold'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {project.liveUrl && (
                <div className="pt-2">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-transform hover:scale-[1.02]"
                    style={{ background: project.accent || '#22c55e', color: '#03150e' }}
                  >
                    <span>Visit Live App</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
