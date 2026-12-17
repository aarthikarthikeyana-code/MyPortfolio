import React, { useEffect, useState } from 'react';
import { motion, MotionConfig, useScroll, useSpring, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Download, Mail, Github, Globe,
  GraduationCap, FileText, Menu, X,
  ExternalLink, Linkedin,
} from 'lucide-react';

import { PORTFOLIO_DATA }         from './data/portfolioData';
import ProjectModal               from './components/ProjectModal';
import InteractiveProjectShowcase from './components/InteractiveProjectShowcase';
import ThemeToggle                from './components/ThemeToggle';
import SpotlightRevealHero        from './components/ui/SpotlightRevealHero';
import AboutOrganic3D             from './components/ui/AboutOrganic3D';
import SkillsOrbit3D              from './components/ui/SkillsOrbit3D';
import ExperienceStickyTimeline   from './components/ui/ExperienceStickyTimeline';
import FluidAuraStats             from './components/ui/FluidAuraStats';
import ContactWithGlobe           from './components/ui/ContactWithGlobe';
import EditorialHeading           from './components/ui/EditorialHeading';
import BotanicalSpotlightCard     from './components/ui/BotanicalSpotlightCard';
import { useTheme }               from './context/ThemeContext';

/* ── Mouse spotlight ─────────────────────────────── */
function Spotlight() {
  useEffect(() => {
    const move = e => {
      document.documentElement.style.setProperty('--mx', `${e.clientX}px`);
      document.documentElement.style.setProperty('--my', `${e.clientY}px`);
    };
    window.addEventListener('mousemove', move, { passive: true });
    return () => window.removeEventListener('mousemove', move);
  }, []);
  return <div className="spotlight" />;
}

/* ── Section label ──────────────────────────────── */
function Label({ n, text }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: reduceMotion ? 0 : 0.5 }}
      className="flex items-center gap-3 mb-6">
      <span className="text-label" style={{ color: 'var(--neon)' }}>{String(n).padStart(2, '0')}</span>
      <span className="w-8 h-px" style={{ background: 'linear-gradient(90deg,var(--neon),transparent)' }} />
      <span className="text-label">{text}</span>
    </motion.div>
  );
}

/* ── Fade in block ──────────────────────────────── */
function Fade({ children, delay = 0, className = '', from = 'up' }) {
  const reduceMotion = useReducedMotion();
  const y = from === 'up' ? 24 : from === 'down' ? -24 : 0;
  const x = from === 'left' ? -24 : from === 'right' ? 24 : 0;
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}>
      {children}
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════
   APP
═══════════════════════════════════════════════════ */
export default function App() {
  const { light } = useTheme();

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [selProj,  setSelProj]  = useState(null);
  const [active,   setActive]   = useState('home');

  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 100, damping: 24 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = PORTFOLIO_DATA.navItems.map(i => i.id);
    const obs = new IntersectionObserver(
      e => e.forEach(en => { if (en.isIntersecting) setActive(en.target.id); }),
      { rootMargin: '-40% 0px -55% 0px' }
    );
    ids.forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  /* ── RENDER ──────────────────────────────────── */
  return (
    <MotionConfig reducedMotion="user">
    <div style={{ background: 'var(--bg)', color: 'var(--ink)', minHeight: '100vh' }}>
      <Spotlight />
      <div className="noise" />

      {/* Minimal Scroll Progress Line */}
      <motion.div
        style={{
          scaleX: bar,
          background: scrolled ? 'var(--accent)' : '#eaeddd',
          height: '1.5px',
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          transformOrigin: 'left',
          zIndex: 100,
          opacity: 0.85,
        }}
      />

      {/* ═══ EDITORIAL NAVBAR (Matches Spotlight Hero) ════════ */}
      <motion.header
        initial={{ y: -64, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'backdrop-blur-xl border-b' : 'bg-transparent border-b border-transparent'
        }`}
        style={
          scrolled
            ? {
                background: light ? 'rgba(248, 246, 252, 0.88)' : 'rgba(7, 8, 10, 0.82)',
                borderColor: light ? 'rgba(20, 24, 58, 0.08)' : 'rgba(234, 237, 221, 0.1)',
              }
            : undefined
        }
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-14 h-20 flex items-center justify-between gap-6">
          {/* Minimal Editorial Wordmark */}
          <a href="#home" className="flex items-center gap-3 group">
            <img
              src={PORTFOLIO_DATA.owner.photo}
              alt="Aarthi Karthikeyan"
              className="w-8 h-8 rounded-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
              style={{
                border: scrolled && light ? '1.5px solid rgba(20,24,58,0.18)' : '1.5px solid rgba(234,237,221,0.45)',
              }}
            />
            <div className="flex flex-col">
              <span
                className="font-display font-semibold text-sm tracking-[-0.01em] leading-tight transition-colors"
                style={{ color: scrolled && light ? 'var(--ink)' : '#f8f9f4' }}
              >
                Aarthi Karthikeyan
              </span>
              <span
                className="hidden sm:block font-mono text-[9px] uppercase tracking-[0.18em] leading-tight transition-colors"
                style={{ color: scrolled && light ? 'var(--muted)' : 'rgba(234,237,221,0.62)' }}
              >
                Flutter · React · Django
              </span>
            </div>
          </a>

          {/* Clean Borderless Desktop Links */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
            {PORTFOLIO_DATA.navItems
              .filter(item => item.id !== 'home')
              .map(item => {
                const isActive = active === item.id;
                const inkColor = scrolled && light ? 'var(--ink)' : '#f8f9f4';
                const mutedColor = scrolled && light ? 'var(--muted)' : 'rgba(234,237,221,0.68)';
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="relative py-1 text-[12px] font-medium tracking-[0.04em] transition-colors hover:opacity-100"
                    style={{ color: isActive ? inkColor : mutedColor }}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="editorial-nav-underline"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] rounded-full"
                        style={{ background: scrolled && light ? 'var(--accent)' : '#eaeddd' }}
                      />
                    )}
                  </a>
                );
              })}
          </nav>

          {/* Right Controls: Theme Toggle + Organic Stone Resume Pill */}
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <a
              href={PORTFOLIO_DATA.owner.resumeViewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full text-[12px] font-semibold tracking-[0.01em] transition-all duration-300 hover:scale-[1.03]"
              style={
                scrolled && light
                  ? {
                      background: '#14183A',
                      color: '#f8f9f4',
                    }
                  : {
                      background: '#eaeddd',
                      color: '#15160f',
                    }
              }
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(v => !v)}
              aria-label="Toggle Menu"
              className="lg:hidden p-2.5 rounded-full transition-colors backdrop-blur-md"
              style={
                scrolled && light
                  ? { background: 'rgba(20,24,58,0.06)', color: 'var(--ink)', border: '1px solid rgba(20,24,58,0.12)' }
                  : { background: 'rgba(255,255,255,0.08)', color: '#eaeddd', border: '1px solid rgba(234,237,221,0.2)' }
              }
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden overflow-hidden px-6 pb-5"
            >
              <div
                className="rounded-2xl p-3 space-y-1 backdrop-blur-xl"
                style={{
                  background: light && scrolled ? 'rgba(255,255,255,0.96)' : 'rgba(10,12,14,0.94)',
                  border: light && scrolled ? '1px solid rgba(20,24,58,0.1)' : '1px solid rgba(234,237,221,0.14)',
                }}
              >
                {PORTFOLIO_DATA.navItems.map(item => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMenuOpen(false)}
                    className="block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors"
                    style={
                      active === item.id
                        ? {
                            background: light && scrolled ? 'rgba(20,24,58,0.07)' : 'rgba(234,237,221,0.12)',
                            color: light && scrolled ? 'var(--ink)' : '#ffffff',
                          }
                        : { color: light && scrolled ? 'var(--muted)' : 'rgba(234,237,221,0.72)' }
                    }
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href={PORTFOLIO_DATA.owner.resumeViewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold"
                  style={{ background: '#eaeddd', color: '#15160f' }}
                >
                  <FileText className="w-4 h-4" />
                  <span>View Resume</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <main>

        {/* ═══ HERO – SPOTLIGHT REVEAL ════════════════════════ */}
        <SpotlightRevealHero
          lines={[
            ['Aarthi', 'Karthikeyan.'],
            ['Code', 'that', 'blooms.'],
          ]}
          subtitle="Flutter Mobile Developer · React.js & MERN Stack (MongoDB, Express, React, Node) · Python Django"
          description="Software Developer with 4 Years 3 Months of experience crafting high-performance Android applications, MERN stack SaaS platforms, and modern React.js web interfaces."
          ctaLine1="View"
          ctaLine2="Projects"
          ctaHref="#projects"
          resumeUrl={PORTFOLIO_DATA.owner.resumeUrl}
          resumeFileName={PORTFOLIO_DATA.owner.resumeFileName}
          photo={PORTFOLIO_DATA.owner.photo}
          email={PORTFOLIO_DATA.owner.email}
          github={PORTFOLIO_DATA.owner.github}
          linkedin={PORTFOLIO_DATA.owner.linkedin}
          featuredProject={PORTFOLIO_DATA.projects[0]}
          onPreviewProject={setSelProj}
        />

        {/* ═══ ABOUT — Organic 3D Ivory Cream & Sage Green ════ */}
        <AboutOrganic3D owner={PORTFOLIO_DATA.owner} />

        <div className="divider max-w-[1340px] mx-auto" />

        {/* ═══ SKILLS ══════════════════════════════════════════ */}
        <section id="skills" className="section-depth py-20 max-w-[1340px] mx-auto px-5">
          <Label n={2} text="Technical Skills" />
          <div className="mb-10">
            <EditorialHeading
              text="Tech Stack & Expertise"
              className="font-display text-3xl sm:text-4xl font-black mb-3"
              style={{ color: 'var(--ink)', letterSpacing: '-0.03em' }}
            />
            <p className="text-sm" style={{ color: 'var(--muted)' }}>Every tool and technology I use professionally.</p>
          </div>

          {/* Interactive 3D Orbit Skills with Category Filters & Hover Details */}
          <SkillsOrbit3D />
        </section>

        <div className="divider max-w-[1340px] mx-auto" />

        {/* ═══ EXPERIENCE ══════════════════════════════════════ */}
        <section id="experience" className="section-depth py-20 max-w-[1340px] mx-auto px-5">
          <Label n={3} text="Experience" />
          <div className="mb-10">
            <EditorialHeading
              text="Career Timeline"
              className="font-display text-3xl sm:text-4xl font-black mb-3"
              style={{ color: 'var(--ink)', letterSpacing: '-0.03em' }}
            />
          </div>

          <ExperienceStickyTimeline items={PORTFOLIO_DATA.experience} />
        </section>

        <div className="divider max-w-[1340px] mx-auto" />

        {/* ═══ PROJECTS ════════════════════════════════════════ */}
        <section id="projects" className="py-20 max-w-[1340px] mx-auto px-5">
          <Label n={4} text="Featured Projects" />
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <EditorialHeading
              text="Explore My Work"
              className="font-display text-3xl sm:text-4xl font-black"
              style={{ color: 'var(--ink)', letterSpacing: '-0.03em' }}
            />
            <p className="text-sm max-w-sm" style={{ color: 'var(--muted)' }}>
              Pick a project, explore its screens, and open the details.
            </p>
          </div>
          <InteractiveProjectShowcase projects={PORTFOLIO_DATA.projects} onOpen={setSelProj} />
        </section>

        <div className="divider max-w-[1340px] mx-auto" />

        {/* ═══ RESUME ══════════════════════════════════════════ */}
        <section id="resume" className="py-16 max-w-[1340px] mx-auto px-5">
          <Fade>
            <BotanicalSpotlightCard className="rounded-2xl p-7 sm:p-9">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(122,154,101,0.16)', border: '1px solid rgba(122,154,101,0.32)' }}>
                    <FileText className="w-6 h-6" style={{ color: 'var(--violet2)' }} />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest mb-1" style={{ color: 'var(--amber)' }}>Updated · PDF</div>
                    <h2 className="font-display font-black text-xl" style={{ color: 'var(--ink)' }}>{PORTFOLIO_DATA.owner.resumeFileName}</h2>
                    <p className="text-xs mt-1" style={{ color: 'var(--muted)' }}>
                      {PORTFOLIO_DATA.owner.experience} · Flutter · React.js · MERN Stack · Django
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a href={PORTFOLIO_DATA.owner.resumeViewUrl} target="_blank" rel="noopener noreferrer"
                    className="btn btn-v rounded-xl px-6 py-3 text-sm">
                    <ExternalLink className="w-4 h-4" />View PDF
                  </a>
                  <a href={PORTFOLIO_DATA.owner.resumeUrl} download={PORTFOLIO_DATA.owner.resumeFileName}
                    className="btn btn-cn rounded-xl px-6 py-3 text-sm">
                    <Download className="w-4 h-4" />Download
                  </a>
                </div>
              </div>
            </BotanicalSpotlightCard>
          </Fade>
        </section>

        <div className="divider max-w-[1340px] mx-auto" />

        {/* ═══ ACHIEVEMENTS / HIGHLIGHTS — Floating Glass Cards ═ */}
        <section id="highlights" className="py-16 max-w-[1340px] mx-auto px-5">
          <div className="mb-8">
            <EditorialHeading
              text="Career Highlights"
              className="font-display text-2xl sm:text-3xl font-black mb-2"
              style={{ color: 'var(--ink)', letterSpacing: '-0.03em' }}
            />
            <p className="text-xs font-mono uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
              Verified milestones from experience & academics
            </p>
          </div>
          <FluidAuraStats />
        </section>

        <div className="divider max-w-[1340px] mx-auto" />

        {/* ═══ EDUCATION ═══════════════════════════════════════ */}
        <section id="education" className="py-20 max-w-[1340px] mx-auto px-5">
          <Label n={5} text="Education" />
          <Fade>
            <BotanicalSpotlightCard className="rounded-2xl p-7 sm:p-9">
              <div className="flex flex-col sm:flex-row gap-6 items-start">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(122,154,101,0.16)', border: '1px solid rgba(122,154,101,0.32)' }}>
                  <GraduationCap className="w-7 h-7" style={{ color: 'var(--violet2)' }} />
                </div>
                <div className="flex-1">
                  <div className="font-mono text-[10px] uppercase tracking-widest mb-2" style={{ color: 'var(--amber)' }}>
                    {PORTFOLIO_DATA.education.year} · {PORTFOLIO_DATA.education.score}
                  </div>
                  <EditorialHeading
                    text={PORTFOLIO_DATA.education.degree}
                    className="font-display font-black text-xl sm:text-2xl mb-1"
                    style={{ color: 'var(--ink)', letterSpacing: '-0.03em' }}
                  />
                  <p className="text-sm mb-4" style={{ color: 'var(--muted)' }}>{PORTFOLIO_DATA.education.institution}</p>
                  <div className="flex flex-wrap gap-2">
                    {PORTFOLIO_DATA.education.highlights.map(h => (
                      <motion.span key={h} whileHover={{ scale: 1.06, y: -1 }}
                        className="chip text-xs cursor-default">{h}</motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </BotanicalSpotlightCard>
          </Fade>
        </section>

        <div className="divider max-w-[1340px] mx-auto" />

        {/* ═══ CONTACT — 21st.dev Contact With Globe (@scrollxui) ═ */}
        <ContactWithGlobe owner={PORTFOLIO_DATA.owner} light={light} />
      </main>

      {/* ═══ FOOTER ══════════════════════════════════════════ */}
      <footer className="py-8 border-t" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
        <div className="max-w-[1340px] mx-auto px-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="font-mono text-xs" style={{ color: 'var(--muted)' }}>
            © 2026 <span style={{ color: 'var(--ink)' }}>Aarthi Karthikeyan</span>. All rights reserved.
          </div>
          <div className="flex items-center gap-3">
            {[
              { href: PORTFOLIO_DATA.owner.github, Icon: Github },
              { href: `mailto:${PORTFOLIO_DATA.owner.email}`, Icon: Mail },
              ...(PORTFOLIO_DATA.owner.linkedin ? [{ href: PORTFOLIO_DATA.owner.linkedin, Icon: Linkedin }] : []),
              { href: PORTFOLIO_DATA.owner.portfolioUrl, Icon: Globe },
            ].map(({ href, Icon }) => (
              <a key={href} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
                style={{ background: 'var(--surface2)', border: '1px solid var(--border)', color: 'var(--muted)' }}>
                <Icon className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
          <div className="font-mono text-[10px]" style={{ color: 'var(--muted2)' }}>
            Flutter · React.js · UI/UX
          </div>
        </div>
      </footer>

      {selProj && <ProjectModal project={selProj} onClose={() => setSelProj(null)} />}
    </div>
    </MotionConfig>
  );
}
