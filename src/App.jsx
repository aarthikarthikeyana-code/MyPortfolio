import React, { useEffect, useRef, useState, useMemo } from 'react';
import { motion, useScroll, useSpring, AnimatePresence, useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Download, ArrowRight, Mail, Phone, MapPin, Github, Globe,
  GraduationCap, Briefcase, Code2, Smartphone, Server, Database,
  Palette, Wrench, Maximize2, CheckCircle2, Send, FileText, Menu, X,
  Sparkles, Layers, Zap, Award, Copy, ExternalLink, ChevronDown,
  Images, ArrowUpRight, Terminal, Box, Figma,
} from 'lucide-react';

import { PORTFOLIO_DATA }   from './data/portfolioData';
import TiltCard              from './components/TiltCard';
import AnimatedStat          from './components/AnimatedStat';
import CinematicIntro        from './components/CinematicIntro';
import ProjectModal          from './components/ProjectModal';
import ScreenshotGallery     from './components/ScreenshotGallery';
import ThemeToggle           from './components/ThemeToggle';
import { useTheme }          from './context/ThemeContext';

gsap.registerPlugin(ScrollTrigger);

/* ── Typewriter ─────────────────────────────────── */
function Typewriter({ roles }) {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState('');
  const [del, setDel] = useState(false);
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) { setText(roles[0]); return; }
    const full = roles[idx % roles.length];
    if (!del && text === full) { const t = setTimeout(() => setDel(true), 2000); return () => clearTimeout(t); }
    if (del && text === '') { setDel(false); setIdx(i => (i + 1) % roles.length); return; }
    const t = setTimeout(() => setText(del ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1)), del ? 38 : 68);
    return () => clearTimeout(t);
  }, [text, del, idx, roles]);
  return <span style={{ color: 'var(--neon)' }}>{text}<span className="caret" /></span>;
}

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

/* ── Card mouse-follow gradient ──────────────────── */
function GlowCard({ children, className = '' }) {
  const ref = useRef(null);
  const handleMove = e => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--cx', `${e.clientX - r.left}px`);
    ref.current.style.setProperty('--cy', `${e.clientY - r.top}px`);
  };
  return (
    <div ref={ref} onMouseMove={handleMove} className={`card ${className}`}>
      {children}
    </div>
  );
}

/* ── Section label ──────────────────────────────── */
function Label({ n, text }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5 }}
      className="flex items-center gap-3 mb-6">
      <span className="text-label" style={{ color: 'var(--neon)' }}>{String(n).padStart(2, '0')}</span>
      <span className="w-8 h-px" style={{ background: 'linear-gradient(90deg,var(--neon),transparent)' }} />
      <span className="text-label">{text}</span>
    </motion.div>
  );
}

/* ── Fade in block ──────────────────────────────── */
function Fade({ children, delay = 0, className = '', from = 'up' }) {
  const y = from === 'up' ? 24 : from === 'down' ? -24 : 0;
  const x = from === 'left' ? -24 : from === 'right' ? 24 : 0;
  return (
    <motion.div
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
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

  const [menuOpen,  setMenuOpen]  = useState(false);
  const [selProj,   setSelProj]   = useState(null);
  const [showIntro, setShowIntro] = useState(() =>
    typeof window !== 'undefined' ? !sessionStorage.getItem('intro-seen') : false
  );
  const [active, setActive]   = useState('home');
  const [isMob,  setIsMob]    = useState(() => typeof window !== 'undefined' ? window.innerWidth < 768 : false);
  const [form,   setForm]     = useState({ name: '', email: '', message: '' });
  const [sent,   setSent]     = useState(false);
  const [copied, setCopied]   = useState(false);

  const tlRef  = useRef(null);
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 100, damping: 24 });

  const roles = useMemo(() => [
    'Flutter Developer', 'Frontend Developer', 'UI/UX Designer',
    'Mobile App Developer', 'React.js Developer',
  ], []);

  const SKILL_ICON  = { Frontend: Code2, Mobile: Smartphone, Backend: Server, Database, 'UI/UX': Palette, Tools: Wrench };
  const SKILL_COLOR = { Frontend: '#8B5CF6', Mobile: '#06B6D4', Backend: '#10B981', Database: '#F59E0B', 'UI/UX': '#F43F5E', Tools: '#8B5CF6' };

  useEffect(() => {
    const r = () => setIsMob(window.innerWidth < 768);
    window.addEventListener('resize', r);
    return () => window.removeEventListener('resize', r);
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

  useEffect(() => {
    if (!tlRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.exp-card', {
        x: -32, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: tlRef.current, start: 'top 82%', once: true },
      });
    }, tlRef);
    return () => ctx.revert();
  }, []);

  const finishIntro = () => { sessionStorage.setItem('intro-seen', '1'); setShowIntro(false); };
  const finishToProjects = () => {
    sessionStorage.setItem('intro-seen', '1'); setShowIntro(false);
    setTimeout(() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }), 120);
  };

  const submit = e => {
    e.preventDefault();
    window.location.href = `mailto:${PORTFOLIO_DATA.owner.email}?subject=${encodeURIComponent(`Portfolio — ${form.name}`)}&body=${encodeURIComponent(`From: ${form.name} (${form.email})\n\n${form.message}`)}`;
    setSent(true); setForm({ name: '', email: '', message: '' });
    setTimeout(() => setSent(false), 5000);
  };

  const doCopy = async () => {
    try { await navigator.clipboard.writeText(PORTFOLIO_DATA.owner.email); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {}
  };

  const athirai  = PORTFOLIO_DATA.projects[0];
  const otherPrj = PORTFOLIO_DATA.projects.slice(1);

  /* ── RENDER ──────────────────────────────────── */
  return (
    <div style={{ background: 'var(--bg)', color: 'var(--ink)', minHeight: '100vh' }}>
      <Spotlight />
      <div className="noise" />

      {showIntro && <CinematicIntro onComplete={finishIntro} onExploreProjects={finishToProjects} />}

      {/* Scroll bar */}
      <motion.div style={{ scaleX: bar, background: 'linear-gradient(90deg,var(--violet),var(--neon))',
        height: '2px', position: 'fixed', top: 0, left: 0, right: 0, transformOrigin: 'left', zIndex: 100 }} />

      {/* ═══ NAV ═════════════════════════════════════════════ */}
      <motion.header
        initial={{ y: -72, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="sticky top-0 z-50 nav-glass">
        <div className="max-w-[1340px] mx-auto px-5 h-14 flex items-center justify-between">

          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center font-display font-black text-sm text-white"
              style={{ background: 'linear-gradient(135deg, var(--violet), var(--neon))' }}>
              AK
            </div>
            <div className="hidden sm:block">
              <div className="font-display font-bold text-sm leading-none" style={{ color: 'var(--ink)' }}>Aarthi Karthikeyan</div>
              <div className="text-[10px] font-mono" style={{ color: 'var(--muted)' }}>4 Yrs 3 Mo · Flutter · React</div>
            </div>
          </a>

          {/* Desktop links */}
          <nav className="hidden lg:flex items-center gap-1 px-2 py-1.5 rounded-xl"
            style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
            {PORTFOLIO_DATA.navItems.map(item => (
              <a key={item.id} href={`#${item.id}`}
                className="relative px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
                style={{ color: active === item.id ? '#fff' : 'var(--muted)' }}>
                {active === item.id && (
                  <motion.span layoutId="np"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    className="absolute inset-0 rounded-lg"
                    style={{ background: 'var(--surface2)' }} />
                )}
                <span className="relative">{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a href={PORTFOLIO_DATA.owner.resumeViewUrl} target="_blank" rel="noopener noreferrer"
              className="btn btn-v hidden sm:inline-flex px-4 py-2 text-xs rounded-lg">
              <FileText className="w-3.5 h-3.5" />Resume
            </a>
            <button type="button" onClick={() => setMenuOpen(v => !v)}
              className="lg:hidden p-2 rounded-lg" style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--muted)' }}>
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }} className="lg:hidden overflow-hidden px-5 pb-4">
              <div className="rounded-xl p-3 space-y-1" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
                {PORTFOLIO_DATA.navItems.map(item => (
                  <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)}
                    className="block px-3 py-2.5 rounded-lg text-sm font-semibold"
                    style={active === item.id
                      ? { background: 'var(--surface2)', color: 'var(--ink)' }
                      : { color: 'var(--muted)' }}>
                    {item.label}
                  </a>
                ))}
                <a href={PORTFOLIO_DATA.owner.resumeViewUrl} target="_blank" rel="noopener noreferrer"
                  className="btn btn-v w-full justify-center mt-2 text-sm py-2.5">
                  <FileText className="w-4 h-4" />View Resume
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <main>

        {/* ═══ HERO ════════════════════════════════════════════ */}
        <section id="home" className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-16 pb-24">
          <div className="absolute inset-0 grid-bg opacity-100 pointer-events-none" />
          <div className="orb w-[42rem] h-[42rem] opacity-20 -top-40 -left-40"
            style={{ background: 'radial-gradient(circle, var(--violet), transparent 65%)' }} />
          <div className="orb w-[32rem] h-[32rem] opacity-14 bottom-0 right-0"
            style={{ background: 'radial-gradient(circle, var(--neon), transparent 65%)' }} />

          <div className="relative max-w-[1340px] mx-auto px-5 w-full">
            {/* Eyebrow */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }} className="mb-6">
              <span className="badge">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                Available for Opportunities
              </span>
            </motion.div>

            {/* Main heading — editorial, full-width */}
            <div className="max-w-5xl">
              <motion.h1
                initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="text-display text-5xl sm:text-7xl xl:text-8xl mb-5"
                style={{ color: 'var(--ink)', letterSpacing: '-0.04em', lineHeight: 1 }}>
                AARTHI<br />
                <span className="text-gradient-v">KARTHIKEYAN</span>
              </motion.h1>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.25 }}
                className="font-display text-xl sm:text-2xl font-semibold mb-4"
                style={{ color: 'var(--ink2)' }}>
                Building Digital Experiences.
              </motion.p>

              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.5 }}
                className="text-base sm:text-lg mb-6 font-mono" style={{ color: 'var(--muted)' }}>
                <Typewriter roles={roles} />
              </motion.div>

              <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="text-sm sm:text-base leading-relaxed mb-8 max-w-2xl"
                style={{ color: 'var(--muted)' }}>
                {PORTFOLIO_DATA.owner.summary}
              </motion.p>

              {/* CTA row */}
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="flex flex-wrap items-center gap-3 mb-10">
                <a href={PORTFOLIO_DATA.owner.resumeUrl} download={PORTFOLIO_DATA.owner.resumeFileName}
                  className="btn btn-v rounded-xl px-6 py-3 text-sm">
                  <Download className="w-4 h-4" />Download Resume
                </a>
                <a href="#projects" className="btn btn-cn rounded-xl px-6 py-3 text-sm">
                  View Projects<ArrowUpRight className="w-4 h-4" />
                </a>
                <a href="#contact" className="btn btn-ghost rounded-xl px-6 py-3 text-sm">
                  Contact Me
                </a>
                <div className="flex items-center gap-2 ml-2">
                  {[
                    { href: PORTFOLIO_DATA.owner.github, Icon: Github },
                    { href: `mailto:${PORTFOLIO_DATA.owner.email}`, Icon: Mail },
                  ].map(({ href, Icon }) => (
                    <a key={href} href={href} target={href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors"
                      style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--muted)' }}>
                      <Icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </motion.div>

              {/* Stat strip */}
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="flex flex-wrap gap-4">
                {[
                  { v: '4+', l: 'Years Experience', c: 'var(--violet2)' },
                  { v: '5+', l: 'Major Projects',   c: 'var(--neon)' },
                  { v: '13+',l: 'Technologies',      c: 'var(--em)' },
                  { v: '5',  l: 'Companies',         c: 'var(--amber)' },
                ].map(({ v, l, c }) => (
                  <div key={l} className="flex items-baseline gap-2">
                    <span className="font-display text-3xl font-black" style={{ color: c }}>{v}</span>
                    <span className="text-xs" style={{ color: 'var(--muted)' }}>{l}</span>
                    <span className="ml-2 w-px h-6 self-center hidden sm:block" style={{ background: 'var(--border)' }} />
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Floating tech chips over bottom-right */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-3 pr-2">
              {['Flutter','Dart','React.js','Python','Django','Android','UI/UX'].map((s, i) => (
                <motion.div key={s}
                  initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + i * 0.08, duration: 0.5 }}
                  className="chip"
                  style={{ animationDelay: `${i * 0.4}s`, animation: `float ${5 + i * 0.3}s ease-in-out infinite` }}>
                  {s}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Scroll cue */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
            style={{ color: 'var(--muted)' }}>
            <span className="font-mono text-[9px] uppercase tracking-[0.3em]">Scroll</span>
            <ChevronDown className="w-4 h-4 scue" style={{ color: 'var(--neon)' }} />
          </div>
        </section>

        {/* ═══ MARQUEE ════════════════════════════════════════ */}
        <div className="border-y py-3 overflow-hidden" style={{ borderColor: 'var(--border)', background: 'var(--surface)' }}>
          <div className="marquee flex w-max gap-6">
            {[...Array(2)].map((_, ri) =>
              ['Flutter','Dart','React.js','JavaScript','Python','Django','Neon PostgreSQL',
               'REST APIs','Android','HTML5','CSS3','Git','UI/UX','SQL Server','Render'].map((t, i) => (
                <span key={`${ri}-${i}`} className="font-mono text-xs flex items-center gap-2 whitespace-nowrap"
                  style={{ color: 'var(--muted)' }}>
                  <span className="w-1 h-1 rounded-full" style={{ background: 'var(--violet2)' }} />
                  {t}
                </span>
              ))
            )}
          </div>
        </div>

        {/* ═══ ABOUT — Bento grid ═════════════════════════════ */}
        <section id="about" className="py-20 max-w-[1340px] mx-auto px-5">
          <Label n={1} text="About Me" />
          <div className="grid grid-cols-12 gap-4 auto-rows-auto">

            {/* BIG: intro text */}
            <Fade className="col-span-12 lg:col-span-7 bento p-7 sm:p-9">
              <div className="text-label mb-4" style={{ color: 'var(--violet2)' }}>Profile</div>
              <h2 className="font-display text-3xl sm:text-4xl font-black mb-4" style={{ color: 'var(--ink)', letterSpacing: '-0.03em' }}>
                Engineering With an Eye for Design
              </h2>
              <p className="text-sm sm:text-base leading-relaxed mb-6" style={{ color: 'var(--muted)' }}>
                {PORTFOLIO_DATA.owner.summary}
              </p>
              <div className="flex flex-wrap gap-2">
                {PORTFOLIO_DATA.heroBadges.map(b => <span key={b} className="chip">{b}</span>)}
              </div>
            </Fade>

            {/* Photo */}
            <Fade delay={0.08} from="right" className="col-span-12 sm:col-span-6 lg:col-span-5 bento p-6 flex flex-col items-center justify-center gap-4 relative overflow-hidden">
              <div className="orb w-48 h-48 opacity-25 -top-10 -right-10"
                style={{ background: 'radial-gradient(circle, var(--violet), transparent)' }} />
              <div className="relative">
                <div className="absolute -inset-1.5 rounded-2xl opacity-60"
                  style={{ background: 'linear-gradient(135deg,var(--violet),var(--neon))' }} />
                <img src={PORTFOLIO_DATA.owner.photo} alt="Aarthi"
                  className="relative w-40 h-48 object-cover object-top rounded-2xl" />
              </div>
              <div className="text-center">
                <div className="font-display font-bold text-lg" style={{ color: 'var(--ink)' }}>Aarthi Karthikeyan</div>
                <div className="text-label mt-1">Flutter · React · UI/UX</div>
                <div className="mt-2 flex items-center justify-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="font-mono text-[10px]" style={{ color: 'var(--em)' }}>Available for hire</span>
                </div>
              </div>
              <a href={PORTFOLIO_DATA.owner.resumeUrl} download={PORTFOLIO_DATA.owner.resumeFileName}
                className="btn btn-v rounded-xl px-5 py-2.5 text-xs w-full justify-center">
                <Download className="w-3.5 h-3.5" />Download Resume
              </a>
            </Fade>

            {/* 4 stat tiles */}
            {[
              { value: 4,  suffix: '+', label: 'Years Experience', Icon: Briefcase, c: 'var(--violet2)' },
              { value: 5,  suffix: '',  label: 'Major Projects',   Icon: Zap,       c: 'var(--neon)' },
              { value: 13, suffix: '+', label: 'Technologies',     Icon: Layers,    c: 'var(--em)' },
              { value: 5,  suffix: '',  label: 'Companies',        Icon: Award,     c: 'var(--amber)' },
            ].map(({ value, suffix, label, Icon, c }, i) => (
              <Fade key={label} delay={i * 0.06} className="col-span-6 lg:col-span-3 bento p-5 flex flex-col gap-2">
                <Icon className="w-5 h-5" style={{ color: c }} />
                <AnimatedStat value={value} suffix={suffix} color={c} />
                <div className="text-xs font-semibold" style={{ color: 'var(--muted)' }}>{label}</div>
              </Fade>
            ))}

            {/* Education mini-tile */}
            <Fade delay={0.1} className="col-span-12 sm:col-span-6 bento p-6 flex gap-4 items-start">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(124,58,237,0.15)' }}>
                <GraduationCap className="w-5 h-5" style={{ color: 'var(--violet2)' }} />
              </div>
              <div>
                <div className="text-label mb-1">Education</div>
                <div className="font-display font-bold text-sm" style={{ color: 'var(--ink)' }}>{PORTFOLIO_DATA.education.degree}</div>
                <div className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>{PORTFOLIO_DATA.education.institution}</div>
                <div className="text-xs mt-1 font-mono" style={{ color: 'var(--em)' }}>{PORTFOLIO_DATA.education.year} · {PORTFOLIO_DATA.education.score}</div>
              </div>
            </Fade>

            {/* Location / contact */}
            <Fade delay={0.14} className="col-span-12 sm:col-span-6 bento p-6 flex gap-4 items-start">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'rgba(6,182,212,0.15)' }}>
                <MapPin className="w-5 h-5" style={{ color: 'var(--neon)' }} />
              </div>
              <div className="space-y-1">
                <div className="text-label">Location & Contact</div>
                <div className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>{PORTFOLIO_DATA.owner.location}</div>
                <a href={`mailto:${PORTFOLIO_DATA.owner.email}`} className="text-xs font-mono block" style={{ color: 'var(--muted)' }}>
                  {PORTFOLIO_DATA.owner.email}
                </a>
                <a href={`tel:${PORTFOLIO_DATA.owner.phone}`} className="text-xs font-mono block" style={{ color: 'var(--muted)' }}>
                  {PORTFOLIO_DATA.owner.phone}
                </a>
              </div>
            </Fade>
          </div>
        </section>

        <div className="divider max-w-[1340px] mx-auto" />

        {/* ═══ SKILLS ══════════════════════════════════════════ */}
        <section id="skills" className="py-20 max-w-[1340px] mx-auto px-5">
          <Label n={2} text="Technical Skills" />
          <div className="mb-10">
            <h2 className="font-display text-3xl sm:text-4xl font-black mb-3" style={{ color: 'var(--ink)', letterSpacing: '-0.03em' }}>
              Tech Stack & Expertise
            </h2>
            <p className="text-sm" style={{ color: 'var(--muted)' }}>Every tool and technology I use professionally.</p>
          </div>

          {/* Individual chips cloud */}
          <div className="flex flex-wrap gap-2 mb-12">
            {['Flutter','Dart','Android Dev','React.js','JavaScript ES6+','HTML5','CSS3',
              'Python','Django','SQL','REST API','UI/UX Design','Figma','Git','GitHub','Neon PostgreSQL'].map((s, i) => (
              <motion.span key={s}
                initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }} transition={{ delay: i * 0.025, duration: 0.35 }}
                whileHover={{ scale: 1.08, y: -2 }}
                className="chip cursor-default">
                {s}
              </motion.span>
            ))}
          </div>

          {/* Category cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {PORTFOLIO_DATA.skillCategories.map((cat, i) => {
              const Icon  = SKILL_ICON[cat.title]  || Code2;
              const color = SKILL_COLOR[cat.title] || '#8B5CF6';
              return (
                <Fade key={cat.title} delay={i * 0.06}>
                  <TiltCard className="bento p-6 h-full">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                          style={{ background: `${color}18`, border: `1px solid ${color}35` }}>
                          <Icon className="w-5 h-5" style={{ color }} />
                        </div>
                        <span className="font-display font-bold text-base" style={{ color: 'var(--ink)' }}>{cat.title}</span>
                      </div>
                      <span className="font-mono text-[10px]" style={{ color: 'var(--muted2)' }}>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <div className="h-px mb-4" style={{ background: `linear-gradient(90deg,${color}40,transparent)` }} />
                    <div className="flex flex-wrap gap-2">
                      {cat.items.map(sk => (
                        <span key={sk} className="chip cursor-default text-[11px]">{sk}</span>
                      ))}
                    </div>
                  </TiltCard>
                </Fade>
              );
            })}
          </div>
        </section>

        <div className="divider max-w-[1340px] mx-auto" />

        {/* ═══ EXPERIENCE ══════════════════════════════════════ */}
        <section id="experience" className="py-20 max-w-[1340px] mx-auto px-5">
          <Label n={3} text="Experience" />
          <div className="mb-10">
            <h2 className="font-display text-3xl sm:text-4xl font-black mb-3" style={{ color: 'var(--ink)', letterSpacing: '-0.03em' }}>
              Career Timeline
            </h2>
          </div>

          <div ref={tlRef} className="relative pl-8 sm:pl-12">
            <div className="tl-line" />
            <div className="space-y-6">
              {PORTFOLIO_DATA.experience.map((exp, ei) => (
                <div key={`${exp.company}${exp.period}`} className="exp-card relative">
                  <div className="tl-dot" />
                  <GlowCard className="rounded-2xl p-6 sm:p-7">
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="font-mono text-xs px-3 py-1 rounded-full text-white"
                        style={{ background: 'linear-gradient(135deg,var(--violet),var(--neon))' }}>
                        {exp.period}
                      </span>
                      <span className="font-mono text-[10px] px-2 py-1 rounded-full"
                        style={ei === 0
                          ? { background: 'rgba(16,185,129,0.15)', color: 'var(--em)', border: '1px solid rgba(16,185,129,0.3)' }
                          : { background: 'var(--surface2)', color: 'var(--muted)', border: '1px solid var(--border)' }}>
                        {exp.badge}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-black mb-1" style={{ color: 'var(--ink)', letterSpacing: '-0.02em' }}>
                      {exp.role}
                    </h3>
                    <p className="text-sm font-semibold mb-4" style={{ color: 'var(--violet2)' }}>{exp.company}</p>
                    <ul className="space-y-2 mb-4">
                      {exp.responsibilities.map(r => (
                        <li key={r} className="flex items-start gap-2 text-sm" style={{ color: 'var(--muted)' }}>
                          <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: 'var(--neon)' }} />{r}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {exp.stack.map(tech => <span key={tech} className="chip text-[11px]">{tech}</span>)}
                    </div>
                    {exp.apps && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 pt-4"
                        style={{ borderTop: '1px solid var(--border)' }}>
                        {exp.apps.map(app => (
                          <div key={app.name} className="rounded-xl p-3.5"
                            style={{ background: 'var(--surface2)', border: '1px solid var(--border)' }}>
                            <div className="text-xs font-bold mb-1" style={{ color: 'var(--ink)' }}>{app.name}</div>
                            <div className="text-[11px] mb-2" style={{ color: 'var(--muted)' }}>{app.blurb}</div>
                            <div className="flex flex-wrap gap-1">
                              {app.stack.map(t => (
                                <span key={t} className="text-[9px] font-mono px-1.5 py-0.5 rounded"
                                  style={{ background: 'rgba(124,58,237,0.15)', color: 'var(--violet2)' }}>{t}</span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </GlowCard>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="divider max-w-[1340px] mx-auto" />

        {/* ═══ PROJECTS ════════════════════════════════════════ */}
        <section id="projects" className="py-20 max-w-[1340px] mx-auto px-5">
          <Label n={4} text="Featured Projects" />
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <h2 className="font-display text-3xl sm:text-4xl font-black" style={{ color: 'var(--ink)', letterSpacing: '-0.03em' }}>
              Work Showcase
            </h2>
            <p className="text-sm max-w-sm" style={{ color: 'var(--muted)' }}>
              Real screenshots. Click any image to open fullscreen.
            </p>
          </div>

          {/* ATHIRAI — large feature card */}
          <Fade className="mb-6">
            <div className="rounded-2xl overflow-hidden" style={{ background: 'linear-gradient(135deg,#04241a,#073828)', border: '1px solid rgba(212,175,55,0.4)' }}>
              <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 font-mono text-[10px] px-3 py-1.5 rounded-full mb-4"
                    style={{ background: 'rgba(212,175,55,0.15)', border: '1px solid rgba(212,175,55,0.4)', color: '#d4af37' }}>
                    <Sparkles className="w-3 h-3" />Luxury Heritage · 4 Real Screens
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-black mb-3" style={{ color: '#f6e29c', letterSpacing: '-0.03em' }}>
                    {athirai.title}
                  </h3>
                  <p className="text-sm leading-relaxed mb-5" style={{ color: 'rgba(240,253,244,0.75)' }}>
                    {athirai.description}
                  </p>
                  <div className="flex items-center gap-2 font-mono text-xs mb-4" style={{ color: '#d4af37' }}>
                    <Images className="w-3.5 h-3.5" />{athirai.screenshots.length} screenshots — click to enlarge
                  </div>
                  <ScreenshotGallery screenshots={athirai.screenshots}
                    accentColor="#d4af37" accentColor2="#064e3b" deviceType="phone" />
                </div>
                <div className="lg:col-span-5 space-y-5">
                  <div className="space-y-2">
                    {athirai.highlights.map(hl => (
                      <div key={hl} className="flex items-start gap-2 text-sm" style={{ color: '#f6e29c' }}>
                        <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: '#d4af37' }} />{hl}
                      </div>
                    ))}
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest mb-3" style={{ color: '#d4af37' }}>Stack</div>
                    <div className="flex flex-wrap gap-2">
                      {athirai.stack.map(t => (
                        <span key={t} className="text-xs font-mono px-3 py-1 rounded-full"
                          style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(212,175,55,0.3)', color: '#f6e29c' }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest mb-2" style={{ color: '#d4af37' }}>Screens</div>
                    {athirai.screenshots.map((s, si) => (
                      <div key={s.label} className="flex items-center gap-2 py-1">
                        <span className="font-mono text-[9px]" style={{ color: 'rgba(212,175,55,0.5)' }}>{String(si + 1).padStart(2, '0')}</span>
                        <div className="h-px flex-1" style={{ background: 'rgba(255,255,255,0.08)' }} />
                        <span className="text-[11px] font-semibold" style={{ color: 'rgba(240,253,244,0.8)' }}>{s.label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <button type="button" onClick={() => setSelProj(athirai)}
                      className="btn btn-v rounded-xl px-5 py-2.5 text-xs" style={{ background: 'linear-gradient(135deg,#f6e29c,#d4af37)', color: '#04241a' }}>
                      <Maximize2 className="w-3.5 h-3.5" />Full Details
                    </button>
                    <a href={PORTFOLIO_DATA.owner.github} target="_blank" rel="noopener noreferrer"
                      className="btn rounded-xl px-5 py-2.5 text-xs" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(212,175,55,0.3)', color: '#f6e29c' }}>
                      <Github className="w-3.5 h-3.5" />GitHub
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Fade>

          {/* Other projects — 3-col grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {otherPrj.map((proj, pi) => (
              <Fade key={proj.id} delay={pi * 0.07}>
                <TiltCard className="bento p-5 flex flex-col h-full">
                  <div className="rounded-xl mb-4 flex items-center justify-center overflow-hidden"
                    style={{ height: '130px', background: `linear-gradient(135deg,${proj.secondary || '#1a1a2e'}cc,${proj.accent || '#7C3AED'}18)` }}>
                    <div className="text-center">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-2"
                        style={{ background: `${proj.accent || '#7C3AED'}20`, border: `1px solid ${proj.accent || '#7C3AED'}40` }}>
                        {proj.device === 'laptop'
                          ? <Code2 className="w-6 h-6" style={{ color: proj.accent }} />
                          : <Smartphone className="w-6 h-6" style={{ color: proj.accent }} />}
                      </div>
                      <span className="font-mono text-[10px]" style={{ color: proj.accent || 'var(--violet2)' }}>{proj.subtitle}</span>
                    </div>
                  </div>
                  <div className="font-mono text-[9px] uppercase tracking-widest mb-1" style={{ color: proj.accent || 'var(--violet2)' }}>{proj.subtitle}</div>
                  <h3 className="font-display font-black text-base mb-2" style={{ color: 'var(--ink)', letterSpacing: '-0.02em' }}>{proj.title}</h3>
                  <p className="text-xs leading-relaxed mb-4 flex-1" style={{ color: 'var(--muted)' }}>{proj.description}</p>
                  <div className="mt-auto space-y-3">
                    <div className="flex flex-wrap gap-1.5">
                      {proj.stack.map(t => <span key={t} className="chip text-[10px]">{t}</span>)}
                    </div>
                    <div className="flex gap-2">
                      <button type="button" onClick={() => setSelProj(proj)}
                        className="flex-1 btn btn-v rounded-xl py-2.5 text-xs justify-center">
                        <Maximize2 className="w-3.5 h-3.5" />Details
                      </button>
                      <a href={PORTFOLIO_DATA.owner.github} target="_blank" rel="noopener noreferrer"
                        className="btn btn-ghost rounded-xl px-3.5 py-2.5">
                        <Github className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </TiltCard>
              </Fade>
            ))}
          </div>
        </section>

        <div className="divider max-w-[1340px] mx-auto" />

        {/* ═══ RESUME ══════════════════════════════════════════ */}
        <section id="resume" className="py-16 max-w-[1340px] mx-auto px-5">
          <Fade>
            <div className="rounded-2xl p-7 sm:p-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
              style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg,var(--violet),var(--neon))' }}>
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest mb-1" style={{ color: 'var(--neon)' }}>Updated · PDF</div>
                  <h2 className="font-display font-black text-xl" style={{ color: 'var(--ink)' }}>{PORTFOLIO_DATA.owner.resumeFileName}</h2>
                  <p className="text-xs mt-1" style={{ color: 'var(--muted)' }}>
                    {PORTFOLIO_DATA.owner.experience} · Flutter · React.js · Django · PostgreSQL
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
          </Fade>
        </section>

        <div className="divider max-w-[1340px] mx-auto" />

        {/* ═══ EDUCATION ═══════════════════════════════════════ */}
        <section id="education" className="py-20 max-w-[1340px] mx-auto px-5">
          <Label n={5} text="Education" />
          <Fade>
            <div className="rounded-2xl p-7 sm:p-9"
              style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
              <div className="flex flex-col sm:flex-row gap-6 items-start">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(124,58,237,0.15)', border: '1px solid rgba(124,58,237,0.3)' }}>
                  <GraduationCap className="w-7 h-7" style={{ color: 'var(--violet2)' }} />
                </div>
                <div className="flex-1">
                  <div className="font-mono text-[10px] uppercase tracking-widest mb-2" style={{ color: 'var(--neon)' }}>
                    {PORTFOLIO_DATA.education.year} · {PORTFOLIO_DATA.education.score}
                  </div>
                  <h2 className="font-display font-black text-xl sm:text-2xl mb-1" style={{ color: 'var(--ink)', letterSpacing: '-0.03em' }}>
                    {PORTFOLIO_DATA.education.degree}
                  </h2>
                  <p className="text-sm mb-4" style={{ color: 'var(--muted)' }}>{PORTFOLIO_DATA.education.institution}</p>
                  <div className="flex flex-wrap gap-2">
                    {PORTFOLIO_DATA.education.highlights.map(h => (
                      <motion.span key={h} whileHover={{ scale: 1.06, y: -1 }}
                        className="chip text-xs cursor-default">{h}</motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Fade>
        </section>

        <div className="divider max-w-[1340px] mx-auto" />

        {/* ═══ CONTACT ═════════════════════════════════════════ */}
        <section id="contact" className="py-20 max-w-[1340px] mx-auto px-5">
          <Label n={6} text="Contact" />
          <div className="mb-10">
            <h2 className="font-display text-4xl sm:text-5xl font-black mb-3" style={{ color: 'var(--ink)', letterSpacing: '-0.04em' }}>
              Let's Build<br />
              <span className="text-gradient-cn">Something Great.</span>
            </h2>
            <p className="text-sm" style={{ color: 'var(--muted)' }}>Open to frontend, Flutter and UI/UX opportunities.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Contact info */}
            <Fade className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl p-6" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
                <div className="inline-flex items-center gap-2 font-mono text-[10px] px-3 py-1.5 rounded-full mb-4"
                  style={{ background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.3)', color: 'var(--em)' }}>
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  Open to Opportunities
                </div>
                <h3 className="font-display font-black text-xl mb-4" style={{ color: 'var(--ink)' }}>{PORTFOLIO_DATA.owner.name}</h3>
                <div className="space-y-3">
                  {/* Email */}
                  <div className="flex items-center gap-3">
                    <a href={`mailto:${PORTFOLIO_DATA.owner.email}`}
                      className="flex items-center gap-3 text-sm font-semibold flex-1" style={{ color: 'var(--ink2)' }}>
                      <span className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: 'var(--surface2)', border: '1px solid var(--border)' }}>
                        <Mail className="w-4 h-4" style={{ color: 'var(--violet2)' }} />
                      </span>
                      {PORTFOLIO_DATA.owner.email}
                    </a>
                    <button onClick={doCopy} className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: 'var(--surface2)', border: '1px solid var(--border)', color: 'var(--muted)' }}>
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <AnimatePresence>
                    {copied && (
                      <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                        className="text-xs font-mono pl-11" style={{ color: 'var(--em)' }}>Copied ✓</motion.div>
                    )}
                  </AnimatePresence>
                  {[
                    { href: `tel:${PORTFOLIO_DATA.owner.phone.replace(/\s+/g, '')}`, Icon: Phone, label: PORTFOLIO_DATA.owner.phone },
                    { href: '', Icon: MapPin, label: PORTFOLIO_DATA.owner.location, noLink: true },
                    { href: PORTFOLIO_DATA.owner.github, Icon: Github, label: 'GitHub' },
                    { href: PORTFOLIO_DATA.owner.portfolioUrl, Icon: Globe, label: 'Portfolio' },
                  ].map(({ href, Icon, label, noLink }) => (
                    noLink
                      ? <div key={label} className="flex items-center gap-3 text-sm" style={{ color: 'var(--muted)' }}>
                          <span className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                            style={{ background: 'var(--surface2)', border: '1px solid var(--border)' }}>
                            <Icon className="w-3.5 h-3.5" style={{ color: 'var(--neon)' }} />
                          </span>{label}
                        </div>
                      : <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                          className="flex items-center gap-3 text-sm transition-colors" style={{ color: 'var(--muted)' }}>
                          <span className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                            style={{ background: 'var(--surface2)', border: '1px solid var(--border)' }}>
                            <Icon className="w-3.5 h-3.5" style={{ color: 'var(--violet2)' }} />
                          </span>{label}
                        </a>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2 pt-4 mt-2" style={{ borderTop: '1px solid var(--border)' }}>
                  <a href={`mailto:${PORTFOLIO_DATA.owner.email}`}
                    className="btn btn-v rounded-xl px-4 py-2.5 text-xs flex-1 justify-center">
                    <Mail className="w-3.5 h-3.5" />Email Me
                  </a>
                  <a href={`tel:${PORTFOLIO_DATA.owner.phone.replace(/\s+/g, '')}`}
                    className="btn btn-cn rounded-xl px-4 py-2.5 text-xs flex-1 justify-center">
                    <Phone className="w-3.5 h-3.5" />Call
                  </a>
                </div>
              </div>
            </Fade>

            {/* Form */}
            <Fade delay={0.1} className="lg:col-span-7">
              <form onSubmit={submit} className="rounded-2xl p-6 sm:p-8 space-y-4"
                style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-mono text-[10px] uppercase tracking-widest mb-1.5 block" style={{ color: 'var(--muted)' }}>Name</label>
                    <input className="inp" type="text" required placeholder="Your name"
                      value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                  </div>
                  <div>
                    <label className="font-mono text-[10px] uppercase tracking-widest mb-1.5 block" style={{ color: 'var(--muted)' }}>Email</label>
                    <input className="inp" type="email" required placeholder="your@email.com"
                      value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                  </div>
                </div>
                <div>
                  <label className="font-mono text-[10px] uppercase tracking-widest mb-1.5 block" style={{ color: 'var(--muted)' }}>Message</label>
                  <textarea className="inp resize-none" rows={5} required placeholder="Role details, project requirements, or just say hello..."
                    value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
                </div>
                <motion.button type="submit" whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
                  className="btn btn-v w-full justify-center rounded-xl py-3.5 text-sm">
                  <Send className="w-4 h-4" />
                  {sent ? 'Opening your mail client ✓' : 'Send Message'}
                </motion.button>
                <p className="font-mono text-[10px] text-center" style={{ color: 'var(--muted2)' }}>
                  Opens your email client · no data stored
                </p>
              </form>
            </Fade>
          </div>
        </section>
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
  );
}
