import React, { useEffect, useRef, useState, useMemo } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Download, ArrowRight, Mail, Phone, MapPin, Github, Globe,
  GraduationCap, Briefcase, Code2, Smartphone, Server, Database,
  Palette, Wrench, Maximize2, CheckCircle2, Send, FileText, Menu, X,
  Sparkles, Layers, Zap, Award, Copy, ExternalLink, ChevronDown,
  Figma, Cpu, Compass, Images,
} from 'lucide-react';

import { PORTFOLIO_DATA }   from './data/portfolioData';
import TiltCard              from './components/TiltCard';
import AnimatedStat          from './components/AnimatedStat';
import CinematicIntro        from './components/CinematicIntro';
import ProjectModal          from './components/ProjectModal';
import ScreenshotGallery     from './components/ScreenshotGallery';
import DeveloperIllustration from './components/DeveloperIllustration';
import ThemeToggle           from './components/ThemeToggle';
import { useTheme }          from './context/ThemeContext';

gsap.registerPlugin(ScrollTrigger);

/* ── CSS-variable helpers ─────────────────────────────────── */
const V = {
  purple: 'var(--purple)',
  blue:   'var(--blue)',
  cyan:   'var(--cyan)',
  pink:   'var(--pink)',
  ink:    'var(--ink)',
  muted:  'var(--ink-muted)',
  canvas: 'var(--canvas)',
  card:   'var(--card-bg)',
  border: 'var(--border)',
};

/* ── Framer Motion presets ───────────────────────────────── */
const fadeUp = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
};
const fadeLeft  = { ...fadeUp, initial: { opacity:0, x:-40 }, whileInView: { opacity:1, x:0 } };
const fadeRight = { ...fadeUp, initial: { opacity:0, x: 40 }, whileInView: { opacity:1, x:0 } };
const scaleIn   = { ...fadeUp, initial: { opacity:0, scale:0.88 }, whileInView: { opacity:1, scale:1 } };
const stagger   = (i, base = fadeUp) => ({ ...base, transition: { ...base.transition, delay: i * 0.08 } });

/* ── Typewriter ─────────────────────────────────────────── */
function TypewriterRoles({ roles }) {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState('');
  const [del, setDel] = useState(false);
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) { setText(roles[0]); return; }
    const full = roles[idx % roles.length];
    if (!del && text === full) { const t = setTimeout(() => setDel(true), 2000); return () => clearTimeout(t); }
    if (del && text === '') { setDel(false); setIdx(i => (i + 1) % roles.length); return; }
    const t = setTimeout(() => setText(del ? full.slice(0, text.length-1) : full.slice(0, text.length+1)), del ? 36 : 65);
    return () => clearTimeout(t);
  }, [text, del, idx, roles]);
  return <span style={{ color: V.purple, fontWeight: 600 }}>{text}<span className="type-caret" /></span>;
}

/* ── Tech Marquee ─────────────────────────────────────────── */
function TechMarquee() {
  const items = ['Flutter','Dart','React.js','JavaScript','Python','Django','Neon PostgreSQL',
    'REST APIs','Android','HTML5','CSS3','Git','UI/UX Design','SQL Server'];
  const row = [...items, ...items];
  return (
    <div className="relative py-4 overflow-hidden border-y" style={{ background: 'var(--section-alt)', borderColor: 'var(--border)' }}>
      <div className="absolute left-0 inset-y-0 w-20 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to right, var(--canvas), transparent)' }} />
      <div className="absolute right-0 inset-y-0 w-20 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to left, var(--canvas), transparent)' }} />
      <div className="animate-marquee flex w-max gap-3">
        {row.map((t, i) => (
          <span key={`${t}${i}`} className="glass-chip px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap flex items-center gap-2"
            style={{ color: V.muted }}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: V.purple }} />{t}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── Section heading ──────────────────────────────────────── */
function SectionHead({ index, eyebrow, title, subtitle, center = false }) {
  return (
    <motion.div {...fadeUp} className={`mb-10 ${center ? 'text-center' : ''}`}>
      <div className={`inline-flex items-center gap-2.5 mb-3 ${center ? 'justify-center' : ''}`}>
        <span className="font-mono text-xs font-bold tracking-[0.3em]" style={{ color: V.purple }}>
          {String(index).padStart(2,'0')}
        </span>
        <span className="h-px w-8" style={{ background: `linear-gradient(to right,${V.purple},${V.cyan})` }} />
        <span className="text-xs font-bold uppercase tracking-[0.22em]" style={{ color: V.purple }}>{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight" style={{ color: V.ink }}>
        {title}
      </h2>
      {subtitle && <p className="text-sm mt-2 max-w-xl" style={{ color: V.muted }}>{subtitle}</p>}
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════
   APP
═══════════════════════════════════════════════════════════ */
export default function App() {
  const { dark } = useTheme();

  const [mobileMenuOpen,  setMobileMenuOpen]  = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [showIntro, setShowIntro] = useState(() =>
    typeof window !== 'undefined' ? !sessionStorage.getItem('intro-seen') : false
  );
  const [activeSection, setActiveSection] = useState('home');
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [form,     setForm]     = useState({ name:'', email:'', message:'' });
  const [formSent, setFormSent] = useState(false);
  const [copied,   setCopied]   = useState(false);

  const timelineRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness:120, damping:28, mass:0.4 });

  const heroRoles = useMemo(() => [
    'Flutter Developer','Frontend Developer','UI/UX Designer',
    'Mobile Application Developer','React.js Developer',
  ], []);

  useEffect(() => {
    const r = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', r);
    return () => window.removeEventListener('resize', r);
  }, []);

  useEffect(() => {
    const ids = PORTFOLIO_DATA.navItems.map(i => i.id);
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id); }),
      { rootMargin: '-40% 0px -55% 0px' }
    );
    ids.forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !timelineRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.exp-item', {
        x: -40, opacity: 0, duration: 0.65, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: timelineRef.current, start: 'top 82%', once: true },
      });
    }, timelineRef);
    return () => ctx.revert();
  }, []);

  const finishIntro = () => { sessionStorage.setItem('intro-seen','1'); setShowIntro(false); };
  const finishIntroToProjects = () => {
    sessionStorage.setItem('intro-seen','1'); setShowIntro(false);
    setTimeout(() => document.getElementById('projects')?.scrollIntoView({ behavior:'smooth' }), 120);
  };

  const handleSubmit = e => {
    e.preventDefault();
    const sub = encodeURIComponent(`Portfolio Contact — ${form.name}`);
    const bod = encodeURIComponent(`From: ${form.name} (${form.email})\n\n${form.message}`);
    window.location.href = `mailto:${PORTFOLIO_DATA.owner.email}?subject=${sub}&body=${bod}`;
    setFormSent(true); setForm({ name:'',email:'',message:'' });
    setTimeout(() => setFormSent(false), 5000);
  };

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(PORTFOLIO_DATA.owner.email); setCopied(true); setTimeout(() => setCopied(false), 2200); } catch {}
  };

  const athiraiProject = PORTFOLIO_DATA.projects[0];
  const stdProjects    = PORTFOLIO_DATA.projects.slice(1);

  /* ── SKILL colours ─── */
  const SKILL_ICONS  = { Frontend:Code2, Mobile:Smartphone, Backend:Server, Database:Database, 'UI/UX':Palette, Tools:Wrench };
  const SKILL_COLORS = { Frontend:V.purple, Mobile:V.blue, Backend:V.cyan, Database:V.pink, 'UI/UX':V.purple, Tools:V.blue };

  return (
    <div style={{ backgroundColor:'var(--canvas)', color:'var(--ink)', minHeight:'100vh' }}>
      {showIntro && <CinematicIntro onComplete={finishIntro} onExploreProjects={finishIntroToProjects} />}

      {/* Scroll progress bar */}
      <motion.div style={{ scaleX: progress, background:`linear-gradient(to right,${V.purple},${V.pink},${V.cyan})`,
        height:'3px', position:'fixed', top:0, left:0, right:0, transformOrigin:'left', zIndex:95 }} />

      {/* ══════════════ NAV ══════════════════════════════════════ */}
      <motion.header
        initial={{ y:-80, opacity:0 }} animate={{ y:0, opacity:1 }}
        transition={{ duration:0.7, ease:[0.22,1,0.36,1] }}
        className="sticky top-0 z-50 glass-nav">
        <div className="w-[94%] max-w-[1400px] mx-auto h-16 flex items-center justify-between gap-4">

          {/* Brand */}
          <a href="#home" className="flex items-center gap-3 group flex-shrink-0">
            <motion.div whileHover={{ scale:1.1, rotate:5 }}
              transition={{ type:'spring', stiffness:400, damping:15 }}
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-display font-extrabold text-sm"
              style={{ background:`linear-gradient(135deg,${V.purple},${V.blue})`, boxShadow:`0 4px 20px color-mix(in srgb,${V.purple} 40%,transparent)` }}>
              AK
            </motion.div>
            <div className="hidden sm:block">
              <div className="font-display font-bold text-sm leading-none transition-colors" style={{ color: V.ink }}>
                AARTHI KARTHIKEYAN
              </div>
              <div className="text-[10px] font-semibold mt-0.5" style={{ color: V.purple }}>
                {PORTFOLIO_DATA.owner.experience}
              </div>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-0.5 px-3 py-2 rounded-full"
            style={{ background:'var(--chip-bg)', border:'1px solid var(--border)', backdropFilter:'blur(12px)' }}>
            {PORTFOLIO_DATA.navItems.map(item => (
              <a key={item.id} href={`#${item.id}`}
                className="relative px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all"
                style={{ color: activeSection === item.id ? '#fff' : V.muted }}>
                {activeSection === item.id && (
                  <motion.span layoutId="nav-pill"
                    transition={{ type:'spring', stiffness:380, damping:30 }}
                    className="absolute inset-0 rounded-full"
                    style={{ background:`linear-gradient(135deg,${V.purple},${V.blue})` }} />
                )}
                <span className="relative">{item.label}</span>
              </a>
            ))}
          </nav>

          {/* Right: resume + theme toggle + github + hamburger */}
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a href={PORTFOLIO_DATA.owner.resumeViewUrl} target="_blank" rel="noopener noreferrer"
              className="hidden sm:inline-flex btn-primary items-center gap-2 px-5 py-2.5 text-xs font-bold">
              <FileText className="w-3.5 h-3.5" /><span>Resume</span>
            </a>
            <a href={PORTFOLIO_DATA.owner.github} target="_blank" rel="noopener noreferrer"
              className="hidden sm:flex w-9 h-9 rounded-xl glass-chip items-center justify-center transition-colors"
              style={{ color: V.muted }}>
              <Github className="w-4 h-4" />
            </a>
            <button type="button" onClick={() => setMobileMenuOpen(v => !v)} aria-label="Menu"
              className="lg:hidden p-2.5 rounded-xl glass-chip" style={{ color: V.purple }}>
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div initial={{ opacity:0, height:0 }} animate={{ opacity:1, height:'auto' }}
              exit={{ opacity:0, height:0 }}
              className="lg:hidden mx-4 mb-4 rounded-2xl px-4 py-4 space-y-1 overflow-hidden"
              style={{ background:'var(--card-bg)', border:'1px solid var(--border)', backdropFilter:'blur(20px)' }}>
              {PORTFOLIO_DATA.navItems.map(item => (
                <a key={item.id} href={`#${item.id}`} onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors"
                  style={activeSection === item.id
                    ? { background:`linear-gradient(135deg,${V.purple},${V.blue})`, color:'#fff' }
                    : { color: V.ink }}>
                  {item.label}
                </a>
              ))}
              <div className="flex items-center gap-3 pt-2">
                <a href={PORTFOLIO_DATA.owner.resumeViewUrl} target="_blank" rel="noopener noreferrer"
                  className="flex-1 btn-primary inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold">
                  <FileText className="w-4 h-4" />View Resume
                </a>
                <ThemeToggle />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <main>

        {/* ══════════════ HERO ═════════════════════════════════════ */}
        <section id="home" className="relative overflow-hidden min-h-[calc(100vh-4rem)] flex items-center py-10">
          <div className="absolute inset-0 grid-pattern pointer-events-none opacity-60" />
          <div className="orb w-[32rem] h-[32rem] -top-32 -left-32 opacity-25" style={{ background:`radial-gradient(circle,${V.purple},transparent 70%)` }} />
          <div className="orb w-[26rem] h-[26rem] top-1/3 -right-40 opacity-15" style={{ background:`radial-gradient(circle,${V.pink},transparent 70%)` }} />

          <div className="relative w-[94%] max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* LEFT */}
            <motion.div initial={{ opacity:0, x:-40 }} animate={{ opacity:1, x:0 }}
              transition={{ duration:0.9, ease:[0.22,1,0.36,1] }} className="space-y-5 order-2 lg:order-1">

              <motion.div initial={{ opacity:0, y:-16 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.2, duration:0.5 }}>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold"
                  style={{ background:`color-mix(in srgb,${V.purple} 10%,transparent)`, border:`1.5px solid color-mix(in srgb,${V.purple} 25%,transparent)`, color: V.purple }}>
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  Available for Opportunities
                </div>
              </motion.div>

              <div>
                <motion.p initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.3, duration:0.5 }}
                  className="text-sm font-semibold tracking-[0.3em] uppercase mb-2" style={{ color: V.muted }}>
                  Hello, I'm
                </motion.p>
                <motion.h1 initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}
                  transition={{ delay:0.35, duration:0.7, ease:[0.22,1,0.36,1] }}
                  className="font-display text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight leading-[1.06] text-gradient-full">
                  AARTHI<br />KARTHIKEYAN
                </motion.h1>
              </div>

              <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.45, duration:0.6 }}
                className="font-display text-xl sm:text-2xl font-bold" style={{ color: V.ink }}>
                Building Digital Experiences.
              </motion.div>

              <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.55, duration:0.5 }}
                className="text-base sm:text-lg min-h-[32px]">
                <TypewriterRoles roles={heroRoles} />
              </motion.div>

              <motion.p initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.65, duration:0.6 }}
                className="text-sm sm:text-base leading-relaxed max-w-lg" style={{ color: V.muted }}>
                {PORTFOLIO_DATA.owner.summary}
              </motion.p>

              {/* Stats */}
              <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.75, duration:0.6 }}
                className="grid grid-cols-3 gap-3 max-w-sm">
                {[
                  { v:'4+',  l:'Years Experience', c:V.purple },
                  { v:'5+',  l:'Major Projects',   c:V.blue },
                  { v:'13+', l:'Technologies',     c:V.cyan },
                ].map(({ v, l, c }) => (
                  <motion.div key={l} whileHover={{ y:-4, scale:1.05 }}
                    transition={{ type:'spring', stiffness:400, damping:20 }}
                    className="glass-card rounded-2xl px-3 py-4 text-center">
                    <div className="font-display text-2xl font-extrabold" style={{ color: c }}>{v}</div>
                    <div className="text-[10px] font-semibold mt-1 leading-tight" style={{ color: V.muted }}>{l}</div>
                  </motion.div>
                ))}
              </motion.div>

              {/* CTA buttons */}
              <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.85, duration:0.6 }}
                className="flex flex-wrap gap-3">
                <a href={PORTFOLIO_DATA.owner.resumeUrl} download={PORTFOLIO_DATA.owner.resumeFileName}
                  className="btn-primary inline-flex items-center gap-2 px-6 py-3.5 text-sm">
                  <Download className="w-4 h-4" />Download Resume
                </a>
                <a href="#projects" className="btn-outline inline-flex items-center gap-2 px-6 py-3.5 text-sm">
                  Explore My Work<ArrowRight className="w-4 h-4" />
                </a>
                <a href="#contact" className="btn-ghost inline-flex items-center gap-2 px-6 py-3.5 text-sm">
                  Contact Me
                </a>
              </motion.div>

              {/* Social */}
              <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:1.0, duration:0.5 }}
                className="flex items-center gap-3">
                {[
                  { href:PORTFOLIO_DATA.owner.github,       Icon:Github, label:'GitHub' },
                  { href:`mailto:${PORTFOLIO_DATA.owner.email}`, Icon:Mail, label:'Email' },
                  { href:PORTFOLIO_DATA.owner.portfolioUrl, Icon:Globe,  label:'Portfolio' },
                ].map(({ href, Icon, label }) => (
                  <a key={label} href={href} target={href.startsWith('http')?'_blank':undefined}
                    rel="noopener noreferrer" title={label}
                    className="w-10 h-10 rounded-xl glass-chip flex items-center justify-center transition-colors"
                    style={{ color: V.muted }}>
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </motion.div>
            </motion.div>

            {/* RIGHT — developer illustration */}
            <motion.div initial={{ opacity:0, x:40 }} animate={{ opacity:1, x:0 }}
              transition={{ duration:0.9, delay:0.2, ease:[0.22,1,0.36,1] }}
              className="order-1 lg:order-2 flex items-center justify-center">
              <DeveloperIllustration isMobile={isMobile} />
            </motion.div>
          </div>

          {/* Scroll cue */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-1" style={{ color: V.muted }}>
            <span className="text-[9px] font-mono uppercase tracking-[0.35em]">Scroll Down</span>
            <ChevronDown className="w-4 h-4 scroll-cue" style={{ color: V.purple }} />
          </div>

          {/* Wave bottom */}
          <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none" style={{ height:'80px' }}>
            <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ width:'100%', height:'100%' }}>
              <path d="M0,40 C200,80 400,0 720,40 C1040,80 1240,0 1440,40 L1440,80 L0,80 Z" fill="rgba(112,71,232,0.07)" />
              <path d="M0,55 C240,20 480,70 720,55 C960,40 1200,70 1440,55 L1440,80 L0,80 Z" fill="rgba(57,120,255,0.06)" />
              <path d="M0,65 C300,45 600,80 900,65 C1100,55 1300,75 1440,65 L1440,80 L0,80 Z" fill="rgba(22,199,217,0.05)" />
              <path d="M0,72 C360,60 720,80 1080,72 C1200,68 1350,76 1440,72 L1440,80 L0,80 Z" fill="rgba(244,91,218,0.04)" />
            </svg>
          </div>
        </section>

        <TechMarquee />

        {/* ══════════════ ABOUT ════════════════════════════════════ */}
        <section id="about" className="relative py-16 overflow-hidden">
          <div className="orb w-[26rem] h-[26rem] -left-48 top-1/4 opacity-10" style={{ background:`radial-gradient(circle,${V.purple},transparent 70%)` }} />
          <div className="w-[94%] max-w-[1400px] mx-auto">
            <SectionHead index={1} eyebrow="About Me" title="Engineering With an Eye for Design"
              subtitle="Who I am and what I bring to your team." />

            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              {/* Photo */}
              <motion.div {...fadeLeft} className="md:col-span-4 glass-card rounded-3xl p-6 flex flex-col items-center gap-4">
                <div className="relative group">
                  <div className="absolute -inset-2 rounded-3xl blur-xl opacity-45 group-hover:opacity-70 transition-opacity"
                    style={{ background:`linear-gradient(135deg,${V.purple},${V.pink})` }} />
                  <img src={PORTFOLIO_DATA.owner.photo} alt={PORTFOLIO_DATA.owner.name}
                    className="relative w-52 h-60 object-cover object-top rounded-3xl"
                    style={{ border:'3px solid var(--surface)' }} />
                  <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 glass-chip rounded-xl px-3 py-1.5 flex items-center gap-1.5 whitespace-nowrap">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[10px] font-bold" style={{ color: V.ink }}>Open to Work</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2.5 w-full mt-2">
                  {[{ l:'Location', v:PORTFOLIO_DATA.owner.location }, { l:'Degree', v:'M.Sc. 83%' }].map(({ l, v }) => (
                    <div key={l} className="glass-chip rounded-xl px-3 py-2 text-center">
                      <div className="text-[9px] font-mono uppercase tracking-wider" style={{ color: V.muted }}>{l}</div>
                      <div className="text-xs font-bold mt-0.5" style={{ color: V.ink }}>{v}</div>
                    </div>
                  ))}
                </div>
                <a href={PORTFOLIO_DATA.owner.resumeUrl} download={PORTFOLIO_DATA.owner.resumeFileName}
                  className="btn-primary w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm">
                  <Download className="w-4 h-4" />Download Resume
                </a>
              </motion.div>

              {/* Bio */}
              <motion.div {...fadeRight} className="md:col-span-8 glass-card rounded-3xl p-6 sm:p-7 space-y-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4" style={{ color: V.purple }} />
                  <span className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: V.purple }}>Profile</span>
                </div>
                <h3 className="font-display text-2xl font-extrabold" style={{ color: V.ink }}>{PORTFOLIO_DATA.owner.name}</h3>
                <p className="text-sm leading-relaxed" style={{ color: V.muted }}>{PORTFOLIO_DATA.owner.summary}</p>
                <div className="flex flex-wrap gap-2">
                  {PORTFOLIO_DATA.heroBadges.map(b => (
                    <span key={b} className="skill-badge px-3 py-1.5 rounded-xl text-[11px] font-semibold">{b}</span>
                  ))}
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold pt-1" style={{ color: V.muted }}>
                  <Award className="w-4 h-4 flex-shrink-0" style={{ color: V.blue }} />
                  M.Sc. Software Systems (5-Year Integrated) • 83% Distinction — Kongu Engineering College
                </div>
              </motion.div>

              {/* Stats */}
              {[
                { value:4,  suffix:'+', label:'Years Experience', Icon:Briefcase, c:V.purple },
                { value:5,  suffix:'',  label:'Major Projects',   Icon:Zap,       c:V.blue   },
                { value:13, suffix:'+', label:'Technologies',     Icon:Layers,    c:V.cyan   },
                { value:5,  suffix:'',  label:'Companies',        Icon:Award,     c:V.pink   },
              ].map(({ value, suffix, label, Icon, c }, i) => (
                <motion.div key={label} {...stagger(i, scaleIn)} className="md:col-span-3 glass-card rounded-2xl p-5 flex flex-col gap-2">
                  <Icon className="w-5 h-5" style={{ color: c }} />
                  <AnimatedStat value={value} suffix={suffix} color={c} />
                  <div className="text-[11px] font-semibold" style={{ color: V.muted }}>{label}</div>
                </motion.div>
              ))}

              {/* Capability mini-cards */}
              {[
                { Icon:Smartphone, title:'Cross-Platform Mobile', desc:'Flutter & Dart Android applications with 60fps UIs.', c:V.purple },
                { Icon:Code2,      title:'Modern Frontend',       desc:'React.js with reusable, maintainable components.',  c:V.blue   },
                { Icon:Server,     title:'API Integration',       desc:'Python Django REST APIs on Neon PostgreSQL.',       c:V.cyan   },
              ].map(({ Icon, title, desc, c }, i) => (
                <motion.div key={title} {...stagger(i, fadeUp)} className="md:col-span-4 glass-card rounded-2xl p-5 flex gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background:`color-mix(in srgb,${c} 12%,transparent)`, border:`1.5px solid color-mix(in srgb,${c} 25%,transparent)` }}>
                    <Icon className="w-5 h-5" style={{ color: c }} />
                  </div>
                  <div>
                    <div className="text-sm font-bold mb-1" style={{ color: V.ink }}>{title}</div>
                    <div className="text-[11px] leading-relaxed" style={{ color: V.muted }}>{desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <div className="section-divider w-[94%] max-w-[1400px] mx-auto" />

        {/* ══════════════ SKILLS ═══════════════════════════════════ */}
        <section id="skills" className="relative py-16 overflow-hidden" style={{ background:'var(--section-alt)' }}>
          <div className="orb w-[24rem] h-[24rem] -right-40 top-10 opacity-10" style={{ background:`radial-gradient(circle,${V.pink},transparent 70%)` }} />
          <div className="w-[94%] max-w-[1400px] mx-auto">
            <SectionHead index={2} eyebrow="Technical Skills" title="Core Technologies & Engineering Stack"
              subtitle="Interactive skill cards — hover to explore." />

            <div className="flex flex-wrap justify-center gap-2.5 mb-8">
              {['Flutter','Dart','Android Development','React.js','JavaScript','HTML5','CSS3',
                'Python','Django','SQL','REST API','UI/UX Design','Figma','Git'].map((s, i) => (
                <motion.span key={s} initial={{ opacity:0, scale:0.8 }} whileInView={{ opacity:1, scale:1 }}
                  viewport={{ once:true }} transition={{ delay:i*0.03, duration:0.4 }}
                  whileHover={{ scale:1.08, y:-3 }}
                  className="skill-badge px-4 py-2 rounded-2xl text-sm font-semibold cursor-default">
                  {s}
                </motion.span>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {PORTFOLIO_DATA.skillCategories.map((cat, i) => {
                const Icon  = SKILL_ICONS[cat.title]  || Code2;
                const color = SKILL_COLORS[cat.title] || V.purple;
                return (
                  <TiltCard key={cat.title} className="glass-card rounded-3xl p-6 space-y-4">
                    <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
                      viewport={{ once:true }} transition={{ delay:i*0.07, duration:0.5 }} className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-11 h-11 rounded-2xl flex items-center justify-center"
                            style={{ background:`color-mix(in srgb,${color} 12%,transparent)`, border:`1.5px solid color-mix(in srgb,${color} 28%,transparent)` }}>
                            <Icon className="w-5 h-5" style={{ color }} />
                          </div>
                          <h3 className="font-display text-lg font-bold" style={{ color: V.ink }}>{cat.title}</h3>
                        </div>
                        <span className="font-mono text-[10px] font-bold tracking-widest" style={{ color: V.muted }}>
                          {String(i+1).padStart(2,'0')}
                        </span>
                      </div>
                      <div className="h-px" style={{ background:`linear-gradient(90deg,${color}40,${color}15,transparent)` }} />
                      <div className="flex flex-wrap gap-2">
                        {cat.items.map(skill => (
                          <motion.span key={skill} whileHover={{ scale:1.08, y:-2 }}
                            className="skill-badge px-3 py-1.5 rounded-xl text-xs font-semibold cursor-default">
                            {skill}
                          </motion.span>
                        ))}
                      </div>
                    </motion.div>
                  </TiltCard>
                );
              })}
            </div>
          </div>
        </section>

        <div className="section-divider w-[94%] max-w-[1400px] mx-auto" />

        {/* ══════════════ EXPERIENCE ═══════════════════════════════ */}
        <section id="experience" className="relative py-16 overflow-hidden">
          <div className="orb w-[26rem] h-[26rem] -left-40 top-1/4 opacity-08" style={{ background:`radial-gradient(circle,${V.blue},transparent 70%)` }} />
          <div className="w-[94%] max-w-[1400px] mx-auto">
            <SectionHead index={3} eyebrow="Career Timeline" title="Professional Experience" />
            <div ref={timelineRef} className="relative">
              <div className="absolute left-4 sm:left-6 top-2 bottom-2 w-[2px] rounded-full"
                style={{ background:`linear-gradient(to bottom,${V.purple},${V.blue},${V.cyan},transparent)` }} />
              <div className="space-y-5">
                {PORTFOLIO_DATA.experience.map((exp, ei) => (
                  <div key={`${exp.company}${exp.period}`} className="exp-item relative pl-12 sm:pl-16">
                    <div className="absolute left-[9px] sm:left-[17px] top-6 w-3.5 h-3.5 rounded-full timeline-dot z-10"
                      style={{ background:`linear-gradient(135deg,${V.purple},${V.blue})` }} />
                    <TiltCard className="glass-card rounded-3xl p-6 sm:p-7">
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className="px-3 py-1 rounded-full text-xs font-bold text-white"
                          style={{ background:`linear-gradient(135deg,${V.purple},${V.blue})` }}>
                          {exp.period}
                        </span>
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold"
                          style={ei === 0
                            ? { background:`linear-gradient(135deg,${V.cyan},${V.blue})`, color:'#fff' }
                            : { background:`color-mix(in srgb,${V.purple} 12%,transparent)`, border:`1px solid color-mix(in srgb,${V.purple} 28%,transparent)`, color: V.purple }}>
                          {exp.badge}
                        </span>
                      </div>
                      <h3 className="font-display text-xl font-bold" style={{ color: V.ink }}>{exp.role}</h3>
                      <p className="text-sm font-semibold mb-3" style={{ color: V.purple }}>{exp.company}</p>
                      <ul className="space-y-1.5 text-sm mb-4" style={{ color: V.muted }}>
                        {exp.responsibilities.map(r => (
                          <li key={r} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: V.blue }} />{r}
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {exp.stack.map(tech => (
                          <span key={tech} className="skill-badge px-2.5 py-1 rounded-lg text-[11px] font-semibold">{tech}</span>
                        ))}
                      </div>
                      {exp.apps && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3 pt-3"
                          style={{ borderTop:`1px solid color-mix(in srgb,${V.purple} 15%,transparent)` }}>
                          {exp.apps.map(app => (
                            <div key={app.name} className="rounded-2xl p-3.5 hover:-translate-y-1 transition-transform"
                              style={{ background:`color-mix(in srgb,${V.purple} 6%,transparent)`, border:`1px solid color-mix(in srgb,${V.purple} 14%,transparent)` }}>
                              <div className="text-xs font-bold mb-1" style={{ color: V.ink }}>{app.name}</div>
                              <div className="text-[11px] leading-relaxed mb-2" style={{ color: V.muted }}>{app.blurb}</div>
                              <div className="flex flex-wrap gap-1">
                                {app.stack.map(t => (
                                  <span key={t} className="px-1.5 py-0.5 rounded-md text-[9px] font-mono font-bold"
                                    style={{ background:`color-mix(in srgb,${V.purple} 14%,transparent)`, color: V.purple }}>{t}</span>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </TiltCard>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className="section-divider w-[94%] max-w-[1400px] mx-auto" />

        {/* ══════════════ PROJECTS ═════════════════════════════════ */}
        <section id="projects" className="relative py-16 overflow-hidden" style={{ background:'var(--section-alt)' }}>
          <div className="orb w-[28rem] h-[28rem] -right-40 top-10 opacity-08" style={{ background:`radial-gradient(circle,${V.cyan},transparent 70%)` }} />
          <div className="w-[94%] max-w-[1400px] mx-auto">
            <SectionHead index={4} eyebrow="Featured Projects" title="Project Showcase"
              subtitle="Every screenshot is real and clickable. Tap any image to open fullscreen." />

            {/* ATHIRAI — gold dark card */}
            <motion.div {...fadeUp} className="rounded-3xl p-6 sm:p-10 mb-6"
              style={{ background:'linear-gradient(135deg,rgba(4,36,26,0.94),rgba(7,56,40,0.90))',
                       border:'1px solid rgba(212,175,55,0.5)', color:'#fff' }}>
              <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold"
                    style={{ background:'rgba(212,175,55,0.2)', border:'1px solid rgba(212,175,55,0.5)', color:'#f6e29c' }}>
                    <Sparkles className="w-3.5 h-3.5" />Luxury Heritage • 4 Original Screens
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold" style={{ color:'#f6e29c' }}>{athiraiProject.title}</h3>
                  <p className="text-sm max-w-2xl leading-relaxed" style={{ color:'rgba(240,253,244,0.8)' }}>{athiraiProject.description}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {athiraiProject.stack.map(t => (
                    <span key={t} className="px-3 py-1 rounded-full text-xs font-mono"
                      style={{ background:'rgba(255,255,255,0.1)', border:'1px solid rgba(212,175,55,0.35)', color:'#f6e29c' }}>{t}</span>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest" style={{ color:'#d4af37' }}>
                    <Images className="w-3.5 h-3.5" />{athiraiProject.screenshots.length} Screenshots — Click to enlarge
                  </div>
                  <ScreenshotGallery screenshots={athiraiProject.screenshots}
                    accentColor="#d4af37" accentColor2="#064e3b" deviceType="phone" />
                </div>
                <div className="lg:col-span-5 space-y-4">
                  {athiraiProject.highlights.map(hl => (
                    <div key={hl} className="flex items-start gap-2 text-sm" style={{ color:'#f6e29c' }}>
                      <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color:'#d4af37' }} />{hl}
                    </div>
                  ))}
                  <div>
                    <div className="text-xs font-mono uppercase tracking-widest font-bold mb-2" style={{ color:'#d4af37' }}>App Screens</div>
                    {athiraiProject.screenshots.map((s, si) => (
                      <div key={s.label} className="flex items-center gap-2.5 py-1">
                        <span className="font-mono text-[10px]" style={{ color:'rgba(212,175,55,0.6)' }}>{String(si+1).padStart(2,'0')}</span>
                        <div className="h-px flex-1" style={{ background:'rgba(255,255,255,0.1)' }} />
                        <span className="text-[11px] font-semibold" style={{ color:'rgba(240,253,244,0.9)' }}>{s.label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <button type="button" onClick={() => setSelectedProject(athiraiProject)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm hover:scale-105 transition-transform"
                      style={{ background:'linear-gradient(to right,#f6e29c,#d4af37)', color:'#04241a' }}>
                      <Maximize2 className="w-4 h-4" />Full Details
                    </button>
                    <a href={PORTFOLIO_DATA.owner.github} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm hover:scale-105 transition-transform"
                      style={{ background:'rgba(255,255,255,0.1)', border:'1px solid rgba(212,175,55,0.4)', color:'#f6e29c' }}>
                      <Github className="w-4 h-4" />GitHub
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Standard project cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {stdProjects.map((proj, pi) => (
                <motion.div key={proj.id} {...stagger(pi, fadeUp)}>
                  <TiltCard className="glass-card rounded-3xl p-5 flex flex-col h-full">
                    <div className="rounded-2xl mb-4 flex items-center justify-center overflow-hidden"
                      style={{ height:'140px', background:`linear-gradient(135deg,${proj.secondary||'#1e1b4b'}cc,${proj.accent||V.purple}22)` }}>
                      <div className="text-center">
                        <div className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-2"
                          style={{ background:`${proj.accent||V.purple}22`, border:`1.5px solid ${proj.accent||V.purple}50` }}>
                          {proj.device==='laptop'
                            ? <Code2 className="w-6 h-6" style={{ color:proj.accent||V.purple }} />
                            : <Smartphone className="w-6 h-6" style={{ color:proj.accent||V.purple }} />}
                        </div>
                        <span className="text-xs font-bold" style={{ color:proj.accent||V.purple }}>{proj.subtitle}</span>
                      </div>
                    </div>
                    <div className="text-[10px] font-mono uppercase tracking-wider font-semibold mb-1" style={{ color:proj.accent||V.purple }}>{proj.subtitle}</div>
                    <h3 className="font-display text-lg font-bold mt-0.5 mb-2" style={{ color: V.ink }}>{proj.title}</h3>
                    <p className="text-xs leading-relaxed mb-4 flex-1" style={{ color: V.muted }}>{proj.description}</p>
                    <div className="mt-auto space-y-3">
                      <div className="flex flex-wrap gap-1.5">
                        {proj.stack.map(t => <span key={t} className="skill-badge px-2.5 py-1 rounded-lg text-[10px] font-semibold">{t}</span>)}
                      </div>
                      <div className="flex gap-2">
                        <button type="button" onClick={() => setSelectedProject(proj)}
                          className="flex-1 py-2.5 rounded-xl text-white text-xs font-bold flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity"
                          style={{ background:`linear-gradient(135deg,${V.purple},${V.blue})` }}>
                          <Maximize2 className="w-3.5 h-3.5" />Details
                        </button>
                        <a href={PORTFOLIO_DATA.owner.github} target="_blank" rel="noopener noreferrer"
                          className="px-3.5 py-2.5 rounded-xl glass-chip flex items-center justify-center transition-colors"
                          style={{ color: V.muted }}>
                          <Github className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <div className="section-divider w-[94%] max-w-[1400px] mx-auto" />

        {/* ══════════════ RESUME ═══════════════════════════════════ */}
        <section id="resume" className="py-14">
          <div className="w-[94%] max-w-[1400px] mx-auto">
            <motion.div {...fadeUp} className="gradient-border rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 text-white"
                  style={{ background:`linear-gradient(135deg,${V.purple},${V.blue})` }}>
                  <FileText className="w-7 h-7" />
                </div>
                <div>
                  <div className="text-xs font-mono uppercase tracking-widest font-semibold mb-0.5" style={{ color: V.purple }}>Updated Resume • PDF</div>
                  <h2 className="font-display text-xl sm:text-2xl font-extrabold" style={{ color: V.ink }}>{PORTFOLIO_DATA.owner.resumeFileName}</h2>
                  <p className="text-sm mt-1" style={{ color: V.muted }}>Complete {PORTFOLIO_DATA.owner.experience} overview — Flutter, React.js, Django, PostgreSQL.</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 flex-shrink-0">
                <a href={PORTFOLIO_DATA.owner.resumeViewUrl} target="_blank" rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center gap-2 px-6 py-3 text-sm">
                  <ExternalLink className="w-4 h-4" />View Resume
                </a>
                <a href={PORTFOLIO_DATA.owner.resumeUrl} download={PORTFOLIO_DATA.owner.resumeFileName}
                  className="btn-ghost inline-flex items-center gap-2 px-6 py-3 text-sm">
                  <Download className="w-4 h-4" />Download PDF
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        <div className="section-divider w-[94%] max-w-[1400px] mx-auto" />

        {/* ══════════════ EDUCATION ════════════════════════════════ */}
        <section id="education" className="relative py-16 overflow-hidden" style={{ background:'var(--section-alt)' }}>
          <div className="w-[94%] max-w-[1400px] mx-auto">
            <SectionHead index={5} eyebrow="Education" title="Academic Foundation" />
            <motion.div {...scaleIn} className="gradient-border rounded-3xl p-8 sm:p-10">
              <div className="flex flex-col sm:flex-row gap-6 items-start">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 text-white"
                  style={{ background:`linear-gradient(135deg,${V.purple},${V.blue})` }}>
                  <GraduationCap className="w-8 h-8" />
                </div>
                <div className="space-y-3 flex-1">
                  <div className="text-xs font-mono uppercase tracking-widest font-semibold" style={{ color: V.blue }}>
                    {PORTFOLIO_DATA.education.year} • {PORTFOLIO_DATA.education.score}
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-extrabold" style={{ color: V.ink }}>{PORTFOLIO_DATA.education.degree}</h2>
                  <p className="font-semibold text-sm" style={{ color: V.muted }}>{PORTFOLIO_DATA.education.institution}</p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {PORTFOLIO_DATA.education.highlights.map(h => (
                      <motion.span key={h} whileHover={{ scale:1.06, y:-2 }}
                        className="skill-badge px-3 py-1.5 rounded-xl text-xs font-semibold cursor-default">{h}</motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <div className="section-divider w-[94%] max-w-[1400px] mx-auto" />

        {/* ══════════════ CONTACT ══════════════════════════════════ */}
        <section id="contact" className="relative py-16 lg:py-20 overflow-hidden">
          <div className="orb w-[30rem] h-[30rem] -left-40 bottom-0 opacity-10" style={{ background:`radial-gradient(circle,${V.purple},transparent 70%)` }} />
          <div className="orb w-[26rem] h-[26rem] -right-40 top-0 opacity-08" style={{ background:`radial-gradient(circle,${V.pink},transparent 70%)` }} />
          <div className="w-[94%] max-w-[1400px] mx-auto">
            <SectionHead index={6} eyebrow="Get in Touch" title="Let's Build Something Together"
              subtitle="Open to frontend, Flutter and UI/UX opportunities." center />

            <div className="gradient-border rounded-3xl p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Info */}
              <div className="lg:col-span-5 space-y-5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider text-white"
                  style={{ background:`linear-gradient(135deg,${V.purple},${V.blue})` }}>
                  <Sparkles className="w-3.5 h-3.5" />Hire Me • Open to Opportunities
                </div>
                <h3 className="font-display text-2xl font-extrabold" style={{ color: V.ink }}>{PORTFOLIO_DATA.owner.name}</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <a href={`mailto:${PORTFOLIO_DATA.owner.email}`}
                      className="flex items-center gap-3 text-sm font-semibold transition-colors" style={{ color: V.ink }}>
                      <span className="w-9 h-9 rounded-xl glass-chip flex items-center justify-center" style={{ color: V.purple }}>
                        <Mail className="w-4 h-4" />
                      </span>
                      {PORTFOLIO_DATA.owner.email}
                    </a>
                    <button type="button" onClick={copyEmail}
                      className="w-9 h-9 rounded-xl glass-chip flex items-center justify-center flex-shrink-0 transition-colors"
                      style={{ color: V.muted }}>
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                  <AnimatePresence>
                    {copied && (
                      <motion.div initial={{ opacity:0, y:-4 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}
                        className="text-xs font-semibold pl-12" style={{ color:'#16a34a' }}>Email copied ✓</motion.div>
                    )}
                  </AnimatePresence>
                  {[
                    { href:`tel:${PORTFOLIO_DATA.owner.phone.replace(/\s+/g,'')}`, Icon:Phone, label:PORTFOLIO_DATA.owner.phone },
                    { href:'', Icon:MapPin, label:PORTFOLIO_DATA.owner.location, noLink:true },
                    { href:PORTFOLIO_DATA.owner.github, Icon:Github, label:'GitHub' },
                    { href:PORTFOLIO_DATA.owner.portfolioUrl, Icon:Globe, label:PORTFOLIO_DATA.owner.portfolioUrl },
                  ].map(({ href, Icon, label, noLink }) => (
                    noLink
                      ? <div key={label} className="flex items-center gap-3 text-sm" style={{ color: V.muted }}>
                          <span className="w-9 h-9 rounded-xl glass-chip flex items-center justify-center" style={{ color: V.blue }}><Icon className="w-4 h-4" /></span>{label}
                        </div>
                      : <a key={label} href={href} target={href.startsWith('http')?'_blank':undefined} rel="noopener noreferrer"
                          className="flex items-center gap-3 text-sm transition-colors" style={{ color: V.muted }}>
                          <span className="w-9 h-9 rounded-xl glass-chip flex items-center justify-center" style={{ color: V.purple }}><Icon className="w-4 h-4" /></span>{label}
                        </a>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a href={`mailto:${PORTFOLIO_DATA.owner.email}`}
                    className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold">
                    <Mail className="w-3.5 h-3.5" />Direct Email
                  </a>
                  <a href={`tel:${PORTFOLIO_DATA.owner.phone.replace(/\s+/g,'')}`}
                    className="btn-ghost inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold">
                    <Phone className="w-3.5 h-3.5" />Direct Call
                  </a>
                  <a href={PORTFOLIO_DATA.owner.github} target="_blank" rel="noopener noreferrer"
                    className="btn-outline inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold">
                    <Github className="w-3.5 h-3.5" />GitHub
                  </a>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input id="contact-name" name="name" type="text" required placeholder="Your Name"
                    value={form.name} onChange={e => setForm({ ...form, name:e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl glass-input text-sm" />
                  <input id="contact-email" name="email" type="email" required placeholder="Your Email"
                    value={form.email} onChange={e => setForm({ ...form, email:e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl glass-input text-sm" />
                </div>
                <textarea id="contact-message" name="message" rows={5} required
                  placeholder="Share role details or project requirements..."
                  value={form.message} onChange={e => setForm({ ...form, message:e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl glass-input text-sm resize-none" />
                <motion.button type="submit" whileHover={{ scale:1.02 }} whileTap={{ scale:0.98 }}
                  className="btn-primary w-full py-4 rounded-full text-sm font-bold flex items-center justify-center gap-2">
                  <Send className="w-4 h-4" />
                  {formSent ? 'Opening your mail client ✓' : 'Send Message'}
                </motion.button>
                <p className="text-[11px] text-center" style={{ color: V.muted }}>
                  Opens your email client with the message pre-filled — no data stored.
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* ══════════════ FOOTER ═══════════════════════════════════ */}
      <footer className="py-8 border-t" style={{ borderColor:'var(--border)', background:'var(--section-alt)' }}>
        <div className="w-[94%] max-w-[1400px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs" style={{ color: V.muted }}>
          <div className="font-display font-bold" style={{ color: V.ink }}>{PORTFOLIO_DATA.owner.name}</div>
          <div className="flex items-center gap-4">
            {[
              { href:PORTFOLIO_DATA.owner.github, Icon:Github },
              { href:`mailto:${PORTFOLIO_DATA.owner.email}`, Icon:Mail },
              { href:PORTFOLIO_DATA.owner.portfolioUrl, Icon:Globe },
            ].map(({ href, Icon }) => (
              <a key={href} href={href} target={href.startsWith('http')?'_blank':undefined}
                rel="noopener noreferrer" className="transition-colors hover:opacity-80"><Icon className="w-4 h-4" /></a>
            ))}
          </div>
          <div>© 2026 {PORTFOLIO_DATA.owner.name}. All rights reserved.</div>
        </div>
      </footer>

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </div>
  );
}
