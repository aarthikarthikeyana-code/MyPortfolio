import React, { useEffect, useRef, useState, Suspense, useMemo } from 'react';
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

gsap.registerPlugin(ScrollTrigger);

/* ── animation presets ─────────────────────────────────────── */
const fadeUp = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
};
const fadeLeft = {
  initial: { opacity: 0, x: -40 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
};
const fadeRight = {
  initial: { opacity: 0, x: 40 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
};
const scaleIn = {
  initial: { opacity: 0, scale: 0.88 },
  whileInView: { opacity: 1, scale: 1 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
};
const stagger = (i, base = fadeUp) => ({
  ...base,
  transition: { ...base.transition, delay: i * 0.08 },
});

/* ── Typewriter ─────────────────────────────────────────────── */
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
    const t = setTimeout(() => setText(del ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1)), del ? 36 : 65);
    return () => clearTimeout(t);
  }, [text, del, idx, roles]);
  return (
    <span className="text-purple-brand font-semibold">
      {text}<span className="type-caret" />
    </span>
  );
}

/* ── Section heading ─────────────────────────────────────────── */
function SectionHead({ index, eyebrow, title, subtitle, center = false }) {
  return (
    <motion.div {...fadeUp} className={`mb-10 ${center ? 'text-center' : ''}`}>
      <div className={`inline-flex items-center gap-2.5 mb-3 ${center ? 'justify-center' : ''}`}>
        <span className="font-mono text-xs font-bold tracking-[0.3em]" style={{ color: '#7028F5' }}>
          {String(index).padStart(2, '0')}
        </span>
        <span className="h-px w-8" style={{ background: 'linear-gradient(to right,#7028F5,#00D9E8)' }} />
        <span className="text-xs font-bold uppercase tracking-[0.22em]" style={{ color: '#7028F5' }}>{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
        {title}
      </h2>
      {subtitle && <p className="text-ink-muted text-sm mt-2 max-w-xl">{subtitle}</p>}
    </motion.div>
  );
}

/* ── Hero 3D Premium Illustration ───────────────────────────── */
function HeroIllustration({ isMobile }) {
  const techCards = [
    { label: 'Flutter',  icon: '📱', color: '#7028F5', bg: 'rgba(112,40,245,0.12)',  top: '8%',  left: '-5%'  },
    { label: 'React.js', icon: '⚛️',  color: '#176BFF', bg: 'rgba(23,107,255,0.12)', top: '20%', right: '-5%' },
    { label: 'Python',   icon: '🐍', color: '#00D9E8', bg: 'rgba(0,217,232,0.12)',   bottom: '28%', left: '-6%' },
    { label: 'Android',  icon: '🤖', color: '#F45BDA', bg: 'rgba(244,91,218,0.12)',  bottom: '12%', right: '-4%' },
    { label: 'Dart',     icon: '🎯', color: '#7028F5', bg: 'rgba(112,40,245,0.10)',  top: '50%', left: '-8%'  },
    { label: 'UI/UX',    icon: '🎨', color: '#176BFF', bg: 'rgba(23,107,255,0.10)',  top: '45%', right: '-7%' },
  ];

  const holoPanels = [
    { text: 'Flutter • 4+ Yrs',   color: '#7028F5', top: '5%',  right: '8%',  delay: '0.2s' },
    { text: '< React.js />',       color: '#176BFF', bottom: '30%', left: '4%', delay: '0.7s' },
    { text: 'API Connected ✓',     color: '#00D9E8', bottom: '8%',  right: '10%', delay: '1.1s' },
  ];

  return (
    <div className="relative flex items-center justify-center select-none"
      style={{ height: isMobile ? '400px' : '560px' }}>

      {/* ── Background glow blobs ── */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full opacity-30 blur-3xl"
          style={{ background: 'radial-gradient(circle, #7028F5 0%, #F45BDA 50%, transparent 70%)' }} />
        <div className="absolute top-4 right-10 w-40 h-40 rounded-full opacity-20 blur-2xl"
          style={{ background: '#176BFF' }} />
        <div className="absolute bottom-10 left-10 w-32 h-32 rounded-full opacity-20 blur-2xl"
          style={{ background: '#00D9E8' }} />
      </div>

      {/* ── Rotating orbital rings ── */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div className="absolute rounded-full border-2 border-dashed"
          style={{ width: '340px', height: '340px', borderColor: 'rgba(112,40,245,0.22)' }}
          animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }} />
        <motion.div className="absolute rounded-full border"
          style={{ width: '420px', height: '420px', borderColor: 'rgba(23,107,255,0.15)' }}
          animate={{ rotate: -360 }} transition={{ duration: 28, repeat: Infinity, ease: 'linear' }} />
        <motion.div className="absolute rounded-full border"
          style={{ width: '500px', height: '500px', borderColor: 'rgba(244,91,218,0.10)' }}
          animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: 'linear' }} />
      </div>

      {/* ── Orbital dots on first ring ── */}
      {['#7028F5','#F45BDA','#00D9E8'].map((c, i) => (
        <motion.div key={c} className="absolute rounded-full z-10 pointer-events-none"
          style={{ width: '10px', height: '10px', background: c, boxShadow: `0 0 12px ${c}`, top: '50%', left: '50%', marginTop: '-5px', marginLeft: '-5px' }}
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear', delay: i * -6.67 }}
          transformTemplate={({ rotate }) => `rotate(${rotate}) translateX(170px) rotate(-${rotate})`} />
      ))}

      {/* ── Central developer scene ── */}
      <motion.div className="relative z-20"
        initial={{ opacity: 0, scale: 0.85, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>

        {/* Glow halo */}
        <div className="absolute -inset-6 rounded-full blur-2xl opacity-25 pointer-events-none"
          style={{ background: 'linear-gradient(135deg,#7028F5,#F45BDA,#176BFF)' }} />

        {/* Main illustration card */}
        <motion.div
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="relative"
          style={{ width: isMobile ? '240px' : '300px' }}>

          {/* Card glow border */}
          <div className="absolute -inset-0.5 rounded-3xl"
            style={{ background: 'linear-gradient(135deg,#7028F5,#F45BDA,#176BFF,#00D9E8)', borderRadius: '28px' }} />

          {/* Card body */}
          <div className="relative rounded-3xl overflow-hidden"
            style={{ background: 'linear-gradient(145deg,rgba(255,255,255,0.95),rgba(245,241,255,0.9))', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.9)' }}>

            {/* Gradient header strip */}
            <div className="h-3 w-full"
              style={{ background: 'linear-gradient(90deg,#7028F5,#F45BDA,#176BFF,#00D9E8)' }} />

            <div className="p-5 space-y-4">
              {/* Avatar row */}
              <div className="flex items-center gap-3">
                <div className="relative flex-shrink-0">
                  <div className="absolute -inset-1 rounded-2xl blur opacity-60"
                    style={{ background: 'linear-gradient(135deg,#7028F5,#F45BDA)' }} />
                  <img src={PORTFOLIO_DATA.owner.photo} alt="Developer"
                    className="relative w-16 h-16 rounded-2xl object-cover object-top"
                    style={{ border: '2px solid white' }} />
                </div>
                <div>
                  <div className="font-display text-sm font-extrabold text-ink leading-tight">Aarthi</div>
                  <div className="text-xs font-semibold mt-0.5" style={{ color: '#7028F5' }}>Flutter Developer</div>
                  <div className="flex items-center gap-1.5 mt-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[9px] text-ink-muted font-semibold">Available</span>
                  </div>
                </div>
              </div>

              {/* Holographic code panel */}
              <div className="rounded-2xl p-3 font-mono text-[11px] leading-relaxed"
                style={{ background: 'linear-gradient(135deg,rgba(112,40,245,0.08),rgba(23,107,255,0.06))', border: '1px solid rgba(112,40,245,0.15)' }}>
                <div className="flex items-center gap-1.5 mb-2">
                  <div className="w-2 h-2 rounded-full bg-red-400" />
                  <div className="w-2 h-2 rounded-full bg-yellow-400" />
                  <div className="w-2 h-2 rounded-full bg-green-400" />
                  <span className="text-ink-muted ml-1 text-[9px]">main.dart</span>
                </div>
                <div style={{ color: '#7028F5' }}><span style={{ color: '#F45BDA' }}>class</span> <span style={{ color: '#176BFF' }}>AarthiDev</span> {'{'}</div>
                <div className="pl-3 text-ink-muted">  <span style={{ color: '#00D9E8' }}>final</span> stack = <span style={{ color: '#7028F5' }}>"Flutter"</span>;</div>
                <div className="pl-3 text-ink-muted">  <span style={{ color: '#00D9E8' }}>final</span> exp = <span style={{ color: '#F45BDA' }}>"4+ Yrs"</span>;</div>
                <div style={{ color: '#7028F5' }}>{'}'}</div>
              </div>

              {/* Skill progress dots */}
              <div className="space-y-2">
                {[
                  { name: 'Flutter', pct: 92, color: '#7028F5' },
                  { name: 'React.js', pct: 85, color: '#176BFF' },
                  { name: 'UI/UX', pct: 88, color: '#F45BDA' },
                ].map(({ name, pct, color }) => (
                  <div key={name} className="space-y-1">
                    <div className="flex justify-between text-[10px] font-semibold">
                      <span className="text-ink-muted">{name}</span>
                      <span style={{ color }}>{pct}%</span>
                    </div>
                    <div className="h-1.5 rounded-full" style={{ background: 'rgba(112,40,245,0.1)' }}>
                      <motion.div className="h-full rounded-full"
                        style={{ background: `linear-gradient(90deg,${color},${color}99)` }}
                        initial={{ width: 0 }} animate={{ width: `${pct}%` }}
                        transition={{ duration: 1.4, delay: 0.6, ease: [0.22, 1, 0.36, 1] }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* ── Floating tech cards ── */}
      {techCards.map(({ label, icon, color, bg, ...pos }, i) => (
        <motion.div key={label}
          className="absolute z-30 hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl"
          style={{ ...pos, background: 'rgba(255,255,255,0.88)', backdropFilter: 'blur(14px)', border: `1.5px solid ${color}30`, boxShadow: `0 4px 20px ${color}20` }}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
          transition={{ opacity: { delay: i * 0.15 + 0.5, duration: 0.5 }, scale: { delay: i * 0.15 + 0.5, duration: 0.5 }, y: { duration: 3 + i * 0.3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 } }}>
          <span className="text-sm">{icon}</span>
          <span className="text-xs font-bold" style={{ color }}>{label}</span>
        </motion.div>
      ))}

      {/* ── Holographic floating panels ── */}
      {holoPanels.map(({ text, color, delay, ...pos }) => (
        <motion.div key={text}
          className="absolute z-25 hidden md:block"
          style={pos}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0, y: [0, -6, 0] }}
          transition={{ opacity: { delay: parseFloat(delay) + 0.8, duration: 0.6 }, y: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: parseFloat(delay) } }}>
          <div className="px-3 py-1.5 rounded-lg font-mono text-[10px] font-bold"
            style={{ background: `${color}15`, border: `1px solid ${color}40`, color, backdropFilter: 'blur(8px)' }}>
            {text}
          </div>
        </motion.div>
      ))}

      {/* ── Animated particles ── */}
      {[...Array(8)].map((_, i) => {
        const colors = ['#7028F5','#F45BDA','#176BFF','#00D9E8','#7028F5','#F45BDA','#176BFF','#00D9E8'];
        const positions = [
          { top: '10%', left: '5%' }, { top: '75%', left: '88%' },
          { top: '25%', right: '3%' }, { top: '85%', left: '8%' },
          { top: '55%', right: '2%' }, { top: '15%', right: '15%' },
          { bottom: '20%', left: '15%' }, { top: '40%', left: '3%' },
        ];
        return (
          <motion.div key={i} className="absolute rounded-full pointer-events-none hidden sm:block"
            style={{ width: `${5 + i}px`, height: `${5 + i}px`, background: colors[i], opacity: 0.5, ...positions[i] }}
            animate={{ y: [0, -(12 + i * 3), 0], opacity: [0.5, 0.9, 0.5] }}
            transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }} />
        );
      })}
    </div>
  );
}

/* ── Tech marquee ───────────────────────────────────────────── */
function TechMarquee() {
  const items = ['Flutter', 'Dart', 'React.js', 'JavaScript', 'Python', 'Django',
    'Neon PostgreSQL', 'REST APIs', 'Android', 'HTML5', 'CSS3', 'Git', 'UI/UX Design', 'SQL Server'];
  const row = [...items, ...items];
  return (
    <div className="relative py-4 overflow-hidden border-y border-purple-brand/10"
      style={{ background: 'rgba(112,40,245,0.03)' }}>
      <div className="absolute left-0 inset-y-0 w-20 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to right, var(--canvas), transparent)' }} />
      <div className="absolute right-0 inset-y-0 w-20 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to left, var(--canvas), transparent)' }} />
      <div className="animate-marquee flex w-max gap-3">
        {row.map((t, i) => (
          <span key={`${t}${i}`}
            className="glass-chip px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap flex items-center gap-2 text-ink-muted">
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#7028F5' }} />{t}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   APP
═══════════════════════════════════════════════════════════════ */
export default function App() {
  const [mobileMenuOpen,  setMobileMenuOpen]  = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [showIntro, setShowIntro] = useState(() =>
    typeof window !== 'undefined' ? !sessionStorage.getItem('intro-seen') : false
  );
  const [activeSection, setActiveSection] = useState('home');
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [form,     setForm]     = useState({ name: '', email: '', message: '' });
  const [formSent, setFormSent] = useState(false);
  const [copied,   setCopied]   = useState(false);

  const timelineRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  const heroRoles = useMemo(() => [
    'Flutter Developer', 'Frontend Developer', 'UI/UX Designer',
    'Mobile Application Developer', 'React.js Developer',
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

  const finishIntro = () => { sessionStorage.setItem('intro-seen', '1'); setShowIntro(false); };
  const finishIntroToProjects = () => {
    sessionStorage.setItem('intro-seen', '1'); setShowIntro(false);
    setTimeout(() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }), 120);
  };

  const handleSubmit = e => {
    e.preventDefault();
    const sub = encodeURIComponent(`Portfolio Contact — ${form.name}`);
    const bod = encodeURIComponent(`From: ${form.name} (${form.email})\n\n${form.message}`);
    window.location.href = `mailto:${PORTFOLIO_DATA.owner.email}?subject=${sub}&body=${bod}`;
    setFormSent(true); setForm({ name: '', email: '', message: '' });
    setTimeout(() => setFormSent(false), 5000);
  };

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(PORTFOLIO_DATA.owner.email); setCopied(true); setTimeout(() => setCopied(false), 2200); } catch {}
  };

  const athiraiProject = PORTFOLIO_DATA.projects[0];
  const stdProjects    = PORTFOLIO_DATA.projects.slice(1);

  /* ── RENDER ──────────────────────────────────────────────── */
  return (
    <div className="relative min-h-screen" style={{ backgroundColor: '#F5F1FF', color: '#111638' }}>
      {showIntro && <CinematicIntro onComplete={finishIntro} onExploreProjects={finishIntroToProjects} />}

      {/* Scroll progress bar */}
      <motion.div
        style={{ scaleX: progress, background: 'linear-gradient(to right,#7028F5,#F45BDA,#00D9E8)', height: '3px', position: 'fixed', top: 0, left: 0, right: 0, transformOrigin: 'left', zIndex: 95 }} />

      {/* ══════════════════════════════════════════════
          NAV
      ══════════════════════════════════════════════ */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="sticky top-0 z-50 glass-nav">
        <div className="w-[94%] max-w-[1400px] mx-auto h-16 flex items-center justify-between gap-4">
          {/* Brand */}
          <a href="#home" className="flex items-center gap-3 group flex-shrink-0">
            <motion.div whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-display font-extrabold text-sm shadow-glow-purple"
              style={{ background: 'linear-gradient(135deg,#7028F5,#176BFF)' }}>
              AK
            </motion.div>
            <div className="hidden sm:block">
              <div className="font-display font-bold text-sm text-ink group-hover:text-purple-brand transition-colors leading-none">
                AARTHI KARTHIKEYAN
              </div>
              <div className="text-[10px] font-semibold" style={{ color: '#7028F5' }}>{PORTFOLIO_DATA.owner.experience}</div>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-0.5 px-3 py-2 rounded-full"
            style={{ background: 'rgba(255,255,255,0.7)', border: '1px solid rgba(112,40,245,0.12)', backdropFilter: 'blur(12px)' }}>
            {PORTFOLIO_DATA.navItems.map(item => (
              <a key={item.id} href={`#${item.id}`}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  activeSection === item.id ? 'text-white' : 'text-ink-muted hover:text-ink'
                }`}>
                {activeSection === item.id && (
                  <motion.span layoutId="nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full"
                    style={{ background: 'linear-gradient(135deg,#7028F5,#176BFF)' }} />
                )}
                <span className="relative">{item.label}</span>
              </a>
            ))}
          </nav>

          {/* Resume + social */}
          <div className="flex items-center gap-2.5">
            {/* Resume — opens in new tab */}
            <a href={PORTFOLIO_DATA.owner.resumeViewUrl} target="_blank" rel="noopener noreferrer"
              className="hidden sm:inline-flex btn-primary items-center gap-2 px-5 py-2.5 text-xs font-bold">
              <FileText className="w-3.5 h-3.5" /><span>Resume</span>
            </a>
            <a href={PORTFOLIO_DATA.owner.github} target="_blank" rel="noopener noreferrer"
              className="hidden sm:flex w-9 h-9 rounded-xl glass-chip items-center justify-center text-ink-muted hover:text-purple-brand transition-colors">
              <Github className="w-4 h-4" />
            </a>
            <button type="button" onClick={() => setMobileMenuOpen(v => !v)}
              aria-label="Menu" className="lg:hidden p-2.5 rounded-xl glass-chip" style={{ color: '#7028F5' }}>
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden mx-4 mb-4 rounded-2xl px-4 py-4 space-y-1 overflow-hidden"
              style={{ background: 'rgba(255,255,255,0.9)', border: '1px solid rgba(112,40,245,0.15)', backdropFilter: 'blur(20px)' }}>
              {PORTFOLIO_DATA.navItems.map(item => (
                <a key={item.id} href={`#${item.id}`} onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    activeSection === item.id ? 'text-white' : 'text-ink hover:text-purple-brand'
                  }`}
                  style={activeSection === item.id ? { background: 'linear-gradient(135deg,#7028F5,#176BFF)' } : {}}>
                  {item.label}
                </a>
              ))}
              <a href={PORTFOLIO_DATA.owner.resumeViewUrl} target="_blank" rel="noopener noreferrer"
                className="mt-2 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full btn-primary text-sm font-bold">
                <FileText className="w-4 h-4" />View Resume
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <main className="relative">

        {/* ══ HERO ══════════════════════════════════════════════ */}
        <section id="home" className="relative overflow-hidden min-h-[calc(100vh-4rem)] flex items-center py-10">
          <div className="absolute inset-0 grid-pattern pointer-events-none opacity-60" />
          {/* Background orbs */}
          <div className="orb w-[32rem] h-[32rem] -top-32 -left-32 opacity-30" style={{ background: 'radial-gradient(circle,#7028F5,transparent 70%)' }} />
          <div className="orb w-[28rem] h-[28rem] top-1/3 -right-40 opacity-20" style={{ background: 'radial-gradient(circle,#F45BDA,transparent 70%)' }} />
          <div className="orb w-[24rem] h-[24rem] bottom-0 left-1/4 opacity-15" style={{ background: 'radial-gradient(circle,#00D9E8,transparent 70%)' }} />

          <div className="relative w-[94%] max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* LEFT */}
            <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="space-y-6 order-2 lg:order-1">

              {/* Availability badge */}
              <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold"
                  style={{ background: 'rgba(112,40,245,0.08)', border: '1.5px solid rgba(112,40,245,0.2)', color: '#7028F5' }}>
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  Available for Opportunities
                </div>
              </motion.div>

              {/* Name */}
              <div>
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="text-sm font-semibold tracking-[0.3em] uppercase mb-2 text-ink-muted">
                  Hello, I'm
                </motion.p>
                <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight leading-[1.06] text-gradient-full">
                  AARTHI<br />KARTHIKEYAN
                </motion.h1>
              </div>

              {/* Headline */}
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.6 }}
                className="font-display text-xl sm:text-2xl font-bold text-ink">
                Building Digital Experiences.
              </motion.div>

              {/* Typewriter */}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ delay: 0.55, duration: 0.5 }}
                className="flex items-center gap-2 text-base sm:text-lg min-h-[32px]">
                <TypewriterRoles roles={heroRoles} />
              </motion.div>

              {/* Summary */}
              <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65, duration: 0.6 }}
                className="text-ink-muted text-sm sm:text-base leading-relaxed max-w-lg">
                {PORTFOLIO_DATA.owner.summary}
              </motion.p>

              {/* Stats */}
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.75, duration: 0.6 }}
                className="grid grid-cols-3 gap-3 max-w-sm">
                {[
                  { v: '4+', l: 'Years Experience', color: '#7028F5' },
                  { v: '5+', l: 'Major Projects',   color: '#176BFF' },
                  { v: '13+', l: 'Technologies',    color: '#00D9E8' },
                ].map(({ v, l, color }) => (
                  <motion.div key={l} whileHover={{ y: -4, scale: 1.05 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                    className="glass-card rounded-2xl px-3 py-4 text-center">
                    <div className="font-display text-2xl font-extrabold" style={{ color }}>{v}</div>
                    <div className="text-[10px] font-semibold text-ink-muted mt-1 leading-tight">{l}</div>
                  </motion.div>
                ))}
              </motion.div>

              {/* CTAs */}
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.85, duration: 0.6 }}
                className="flex flex-wrap gap-3">
                {/* Download Resume */}
                <a href={PORTFOLIO_DATA.owner.resumeUrl} download={PORTFOLIO_DATA.owner.resumeFileName}
                  className="btn-primary inline-flex items-center gap-2 px-6 py-3.5 text-sm">
                  <Download className="w-4 h-4" />Download Resume
                </a>
                {/* Explore work */}
                <a href="#projects"
                  className="btn-outline inline-flex items-center gap-2 px-6 py-3.5 text-sm">
                  Explore My Work<ArrowRight className="w-4 h-4" />
                </a>
                {/* Contact */}
                <a href="#contact"
                  className="btn-ghost inline-flex items-center gap-2 px-6 py-3.5 text-sm">
                  Contact Me
                </a>
              </motion.div>

              {/* Social links */}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ delay: 1.0, duration: 0.5 }}
                className="flex items-center gap-3">
                {[
                  { href: PORTFOLIO_DATA.owner.github, Icon: Github, label: 'GitHub' },
                  { href: `mailto:${PORTFOLIO_DATA.owner.email}`, Icon: Mail, label: 'Email' },
                  { href: PORTFOLIO_DATA.owner.portfolioUrl, Icon: Globe, label: 'Portfolio' },
                ].map(({ href, Icon, label }) => (
                  <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer" title={label}
                    className="w-10 h-10 rounded-xl glass-chip flex items-center justify-center text-ink-muted hover:text-purple-brand transition-colors">
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </motion.div>
            </motion.div>

            {/* RIGHT — 3D Developer Illustration */}
            <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="order-1 lg:order-2 flex items-center justify-center">
              <DeveloperIllustration isMobile={isMobile} />
            </motion.div>
          </div>

          {/* Scroll cue */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-1 text-ink-muted">
            <span className="text-[9px] font-mono uppercase tracking-[0.35em]">Scroll Down</span>
            <ChevronDown className="w-4 h-4 scroll-cue" style={{ color: '#7028F5' }} />
          </div>

          {/* Wave bottom */}
          <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none" style={{ height: '80px' }}>
            <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ width: '100%', height: '100%' }}>
              <path d="M0,40 C200,80 400,0 720,40 C1040,80 1240,0 1440,40 L1440,80 L0,80 Z" fill="rgba(112,40,245,0.08)" />
              <path d="M0,55 C240,20 480,70 720,55 C960,40 1200,70 1440,55 L1440,80 L0,80 Z" fill="rgba(23,107,255,0.07)" />
              <path d="M0,65 C300,45 600,80 900,65 C1100,55 1300,75 1440,65 L1440,80 L0,80 Z" fill="rgba(0,217,232,0.06)" />
              <path d="M0,72 C360,60 720,80 1080,72 C1200,68 1350,76 1440,72 L1440,80 L0,80 Z" fill="rgba(244,91,218,0.05)" />
            </svg>
          </div>
        </section>

        <TechMarquee />

        {/* ══ ABOUT — bento grid ═══════════════════════════════ */}
        <section id="about" className="relative py-16 overflow-hidden">
          <div className="orb w-[26rem] h-[26rem] -left-48 top-1/4 opacity-15" style={{ background: 'radial-gradient(circle,#7028F5,transparent 70%)' }} />
          <div className="w-[94%] max-w-[1400px] mx-auto">
            <SectionHead index={1} eyebrow="About Me" title="Engineering With an Eye for Design"
              subtitle="Who I am and what I bring to your team." />

            <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
              {/* Photo */}
              <motion.div {...fadeLeft} className="md:col-span-4 glass-card rounded-3xl p-6 flex flex-col items-center gap-4">
                <div className="relative group">
                  <div className="absolute -inset-2 rounded-3xl blur-xl opacity-50 group-hover:opacity-80 transition-opacity"
                    style={{ background: 'linear-gradient(135deg,#7028F5,#F45BDA)' }} />
                  <img src={PORTFOLIO_DATA.owner.photo} alt={PORTFOLIO_DATA.owner.name}
                    className="relative w-52 h-60 object-cover object-top rounded-3xl" style={{ border: '3px solid white' }} />
                  <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 glass-chip rounded-xl px-3 py-1.5 flex items-center gap-1.5 whitespace-nowrap">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[10px] font-bold text-ink">Open to Work</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2.5 w-full mt-2">
                  <div className="glass-chip rounded-xl px-3 py-2 text-center">
                    <div className="text-[9px] font-mono text-ink-muted uppercase tracking-wider">Location</div>
                    <div className="text-xs font-bold text-ink mt-0.5">{PORTFOLIO_DATA.owner.location}</div>
                  </div>
                  <div className="glass-chip rounded-xl px-3 py-2 text-center">
                    <div className="text-[9px] font-mono text-ink-muted uppercase tracking-wider">Degree</div>
                    <div className="text-xs font-bold text-ink mt-0.5">M.Sc. 83%</div>
                  </div>
                </div>
                <a href={PORTFOLIO_DATA.owner.resumeUrl} download={PORTFOLIO_DATA.owner.resumeFileName}
                  className="btn-primary w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm">
                  <Download className="w-4 h-4" />Download Resume
                </a>
              </motion.div>

              {/* Bio */}
              <motion.div {...fadeRight} className="md:col-span-8 glass-card rounded-3xl p-6 sm:p-7 space-y-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4" style={{ color: '#7028F5' }} />
                  <span className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: '#7028F5' }}>Profile</span>
                </div>
                <h3 className="font-display text-2xl font-extrabold text-ink">{PORTFOLIO_DATA.owner.name}</h3>
                <p className="text-ink-muted text-sm leading-relaxed">{PORTFOLIO_DATA.owner.summary}</p>
                <div className="flex flex-wrap gap-2">
                  {PORTFOLIO_DATA.heroBadges.map(b => (
                    <span key={b} className="skill-badge px-3 py-1.5 rounded-xl text-[11px] font-semibold">{b}</span>
                  ))}
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-ink-muted pt-1">
                  <Award className="w-4 h-4" style={{ color: '#176BFF' }} />
                  M.Sc. Software Systems (5-Year Integrated) • 83% Distinction — Kongu Engineering College
                </div>
              </motion.div>

              {/* Stat tiles */}
              {[
                { value: 4, suffix: '+', label: 'Years Experience', Icon: Briefcase, color: '#7028F5' },
                { value: 5, suffix: '',  label: 'Major Projects',   Icon: Zap,       color: '#176BFF' },
                { value: 13, suffix: '+', label: 'Technologies',   Icon: Layers,    color: '#00D9E8' },
                { value: 5, suffix: '',  label: 'Companies',        Icon: Award,     color: '#F45BDA' },
              ].map(({ value, suffix, label, Icon, color }, i) => (
                <motion.div key={label} {...stagger(i, scaleIn)}
                  className="md:col-span-3 glass-card rounded-2xl p-5 flex flex-col gap-2">
                  <Icon className="w-5 h-5" style={{ color }} />
                  <AnimatedStat value={value} suffix={suffix} />
                  <div className="text-[11px] font-semibold text-ink-muted">{label}</div>
                </motion.div>
              ))}

              {/* Capability cards */}
              {[
                { Icon: Smartphone, title: 'Cross-Platform Mobile', desc: 'Flutter & Dart Android applications with 60fps UIs.', color: '#7028F5' },
                { Icon: Code2, title: 'Modern Frontend', desc: 'React.js with reusable, maintainable components.', color: '#176BFF' },
                { Icon: Server, title: 'API Integration', desc: 'Python Django REST APIs on Neon PostgreSQL.', color: '#00D9E8' },
              ].map(({ Icon, title, desc, color }, i) => (
                <motion.div key={title} {...stagger(i, fadeUp)}
                  className="md:col-span-4 glass-card rounded-2xl p-5 flex gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${color}18`, border: `1.5px solid ${color}30` }}>
                    <Icon className="w-5 h-5" style={{ color }} />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-ink mb-1">{title}</div>
                    <div className="text-[11px] text-ink-muted leading-relaxed">{desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <div className="section-divider w-[94%] max-w-[1400px] mx-auto" />

        {/* ══ SKILLS ═══════════════════════════════════════════ */}
        <section id="skills" className="relative py-16 overflow-hidden"
          style={{ background: 'rgba(112,40,245,0.025)' }}>
          <div className="orb w-[24rem] h-[24rem] -right-40 top-10 opacity-15" style={{ background: 'radial-gradient(circle,#F45BDA,transparent 70%)' }} />
          <div className="w-[94%] max-w-[1400px] mx-auto">
            <SectionHead index={2} eyebrow="Technical Skills" title="Core Technologies & Engineering Stack"
              subtitle="Interactive skill cards — hover to explore." />

            {/* Individual floating chips */}
            <div className="flex flex-wrap justify-center gap-2.5 mb-8">
              {['Flutter', 'Dart', 'Android Development', 'React.js', 'JavaScript',
                'HTML5', 'CSS3', 'Python', 'Django', 'SQL', 'REST API', 'UI/UX Design', 'Figma', 'Git']
                .map((s, i) => (
                  <motion.span key={s} initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                    transition={{ delay: i * 0.03, duration: 0.4 }}
                    whileHover={{ scale: 1.08, y: -3 }}
                    className="skill-badge px-4 py-2 rounded-2xl text-sm font-semibold cursor-default">
                    {s}
                  </motion.span>
                ))}
            </div>

            {/* Category cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {PORTFOLIO_DATA.skillCategories.map((cat, i) => {
                const ICONS = { Frontend: Code2, Mobile: Smartphone, Backend: Server, Database: Database, 'UI/UX': Palette, Tools: Wrench };
                const COLORS = { Frontend: '#7028F5', Mobile: '#176BFF', Backend: '#00D9E8', Database: '#F45BDA', 'UI/UX': '#7028F5', Tools: '#176BFF' };
                const Icon = ICONS[cat.title] || Code2;
                const color = COLORS[cat.title] || '#7028F5';
                return (
                  <TiltCard key={cat.title} className="glass-card rounded-3xl p-6 space-y-4">
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }} transition={{ delay: i * 0.07, duration: 0.5 }}
                      className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-11 h-11 rounded-2xl flex items-center justify-center"
                            style={{ background: `${color}15`, border: `1.5px solid ${color}35`, boxShadow: `0 0 20px -6px ${color}50` }}>
                            <Icon className="w-5 h-5" style={{ color }} />
                          </div>
                          <h3 className="font-display text-lg font-bold text-ink">{cat.title}</h3>
                        </div>
                        <span className="font-mono text-[10px] font-bold text-ink-muted tracking-widest">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <div className="h-px" style={{ background: `linear-gradient(90deg,${color}40,${color}15,transparent)` }} />
                      <div className="flex flex-wrap gap-2">
                        {cat.items.map(skill => (
                          <motion.span key={skill} whileHover={{ scale: 1.08, y: -2 }}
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

        {/* ══ EXPERIENCE ════════════════════════════════════════ */}
        <section id="experience" className="relative py-16 overflow-hidden">
          <div className="orb w-[26rem] h-[26rem] -left-40 top-1/4 opacity-12" style={{ background: 'radial-gradient(circle,#176BFF,transparent 70%)' }} />
          <div className="w-[94%] max-w-[1400px] mx-auto">
            <SectionHead index={3} eyebrow="Career Timeline" title="Professional Experience" />
            <div ref={timelineRef} className="relative">
              {/* Spine */}
              <div className="absolute left-4 sm:left-6 top-2 bottom-2 w-[2px] rounded-full"
                style={{ background: 'linear-gradient(to bottom,#7028F5,#176BFF,#00D9E8,rgba(0,217,232,0.1))' }} />
              <div className="space-y-5">
                {PORTFOLIO_DATA.experience.map((exp, ei) => (
                  <div key={`${exp.company}${exp.period}`} className="exp-item relative pl-12 sm:pl-16">
                    <div className="absolute left-[9px] sm:left-[17px] top-6 w-3.5 h-3.5 rounded-full timeline-dot z-10"
                      style={{ background: 'linear-gradient(135deg,#7028F5,#176BFF)' }} />
                    <TiltCard className="glass-card rounded-3xl p-6 sm:p-7">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-2">
                          <span className="px-3 py-1 rounded-full text-xs font-bold text-white"
                            style={{ background: 'linear-gradient(135deg,#7028F5,#176BFF)' }}>
                            {exp.period}
                          </span>
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${ei === 0 ? 'text-white' : 'text-purple-brand'}`}
                            style={ei === 0
                              ? { background: 'linear-gradient(135deg,#00D9E8,#176BFF)' }
                              : { background: 'rgba(112,40,245,0.1)', border: '1px solid rgba(112,40,245,0.25)' }}>
                            {exp.badge}
                          </span>
                        </div>
                      </div>
                      <h3 className="font-display text-xl font-bold text-ink">{exp.role}</h3>
                      <p className="text-sm font-semibold mb-3" style={{ color: '#7028F5' }}>{exp.company}</p>
                      <ul className="space-y-1.5 text-sm text-ink-muted mb-4">
                        {exp.responsibilities.map(r => (
                          <li key={r} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: '#176BFF' }} />{r}
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {exp.stack.map(tech => (
                          <span key={tech} className="skill-badge px-2.5 py-1 rounded-lg text-[11px] font-semibold">{tech}</span>
                        ))}
                      </div>
                      {exp.apps && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3 pt-3 border-t border-purple-brand/10">
                          {exp.apps.map(app => (
                            <div key={app.name} className="rounded-2xl p-3.5 hover:-translate-y-1 transition-transform"
                              style={{ background: 'rgba(112,40,245,0.05)', border: '1px solid rgba(112,40,245,0.12)' }}>
                              <div className="text-xs font-bold text-ink mb-1">{app.name}</div>
                              <div className="text-[11px] text-ink-muted leading-relaxed mb-2">{app.blurb}</div>
                              <div className="flex flex-wrap gap-1">
                                {app.stack.map(t => (
                                  <span key={t} className="px-1.5 py-0.5 rounded-md text-[9px] font-mono font-bold"
                                    style={{ background: 'rgba(112,40,245,0.12)', color: '#7028F5' }}>{t}</span>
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

        {/* ══ PROJECTS ══════════════════════════════════════════ */}
        <section id="projects" className="relative py-16 overflow-hidden"
          style={{ background: 'rgba(112,40,245,0.025)' }}>
          <div className="orb w-[28rem] h-[28rem] -right-40 top-10 opacity-12" style={{ background: 'radial-gradient(circle,#00D9E8,transparent 70%)' }} />
          <div className="w-[94%] max-w-[1400px] mx-auto">
            <SectionHead index={4} eyebrow="Featured Projects" title="Project Showcase"
              subtitle="Every screenshot is real and clickable. Tap any image to open fullscreen." />

            {/* ATHIRAI */}
            <motion.div {...fadeUp} className="gradient-border rounded-3xl p-6 sm:p-10 mb-6"
              style={{ background: 'linear-gradient(135deg,rgba(4,36,26,0.92),rgba(7,56,40,0.88))' }}>
              <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold"
                    style={{ background: 'rgba(212,175,55,0.2)', border: '1px solid rgba(212,175,55,0.5)', color: '#f6e29c' }}>
                    <Sparkles className="w-3.5 h-3.5" />Luxury Heritage • 4 Original Screens
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold" style={{ color: '#f6e29c' }}>{athiraiProject.title}</h3>
                  <p className="text-sm max-w-2xl leading-relaxed" style={{ color: 'rgba(240,253,244,0.8)' }}>{athiraiProject.description}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {athiraiProject.stack.map(t => (
                    <span key={t} className="px-3 py-1 rounded-full text-xs font-mono"
                      style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(212,175,55,0.35)', color: '#f6e29c' }}>{t}</span>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest" style={{ color: '#d4af37' }}>
                    <Images className="w-3.5 h-3.5" />{athiraiProject.screenshots.length} Screenshots — Click to enlarge
                  </div>
                  <ScreenshotGallery screenshots={athiraiProject.screenshots}
                    accentColor="#d4af37" accentColor2="#064e3b" deviceType="phone" />
                </div>
                <div className="lg:col-span-5 space-y-4">
                  {athiraiProject.highlights.map(hl => (
                    <div key={hl} className="flex items-start gap-2 text-sm" style={{ color: '#f6e29c' }}>
                      <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: '#d4af37' }} />{hl}
                    </div>
                  ))}
                  <div>
                    <div className="text-xs font-mono uppercase tracking-widest font-bold mb-2" style={{ color: '#d4af37' }}>App Screens</div>
                    {athiraiProject.screenshots.map((s, si) => (
                      <div key={s.label} className="flex items-center gap-2.5 py-1">
                        <span className="font-mono text-[10px]" style={{ color: 'rgba(212,175,55,0.6)' }}>{String(si + 1).padStart(2, '0')}</span>
                        <div className="h-px flex-1" style={{ background: 'rgba(255,255,255,0.1)' }} />
                        <span className="text-[11px] font-semibold" style={{ color: 'rgba(240,253,244,0.9)' }}>{s.label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <button type="button" onClick={() => setSelectedProject(athiraiProject)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm hover:scale-105 transition-transform"
                      style={{ background: 'linear-gradient(to right,#f6e29c,#d4af37)', color: '#04241a' }}>
                      <Maximize2 className="w-4 h-4" />Full Details
                    </button>
                    <a href={PORTFOLIO_DATA.owner.github} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm hover:scale-105 transition-transform"
                      style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(212,175,55,0.4)', color: '#f6e29c' }}>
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
                    {/* Top colour banner */}
                    <div className="rounded-2xl mb-4 overflow-hidden relative flex items-center justify-center"
                      style={{ height: '140px', background: `linear-gradient(135deg,${proj.secondary || '#1e1b4b'}cc,${proj.accent || '#7028F5'}25)` }}>
                      <div className="text-center">
                        <div className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-2"
                          style={{ background: `${proj.accent || '#7028F5'}25`, border: `1.5px solid ${proj.accent || '#7028F5'}50` }}>
                          {proj.device === 'laptop' ? <Code2 className="w-6 h-6" style={{ color: proj.accent }} /> : <Smartphone className="w-6 h-6" style={{ color: proj.accent }} />}
                        </div>
                        <span className="text-xs font-bold" style={{ color: proj.accent }}>{proj.subtitle}</span>
                      </div>
                    </div>
                    <div className="text-[10px] font-mono uppercase tracking-wider font-semibold mb-1" style={{ color: proj.accent }}>{proj.subtitle}</div>
                    <h3 className="font-display text-lg font-bold text-ink mt-0.5 mb-2">{proj.title}</h3>
                    <p className="text-xs text-ink-muted leading-relaxed mb-4 flex-1">{proj.description}</p>
                    <div className="mt-auto space-y-3">
                      <div className="flex flex-wrap gap-1.5">
                        {proj.stack.map(t => (
                          <span key={t} className="skill-badge px-2.5 py-1 rounded-lg text-[10px] font-semibold">{t}</span>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <button type="button" onClick={() => setSelectedProject(proj)}
                          className="flex-1 py-2.5 rounded-xl text-white text-xs font-bold flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity"
                          style={{ background: 'linear-gradient(135deg,#7028F5,#176BFF)' }}>
                          <Maximize2 className="w-3.5 h-3.5" />Details
                        </button>
                        <a href={PORTFOLIO_DATA.owner.github} target="_blank" rel="noopener noreferrer"
                          className="px-3.5 py-2.5 rounded-xl glass-chip text-ink-muted hover:text-purple-brand transition-colors flex items-center justify-center">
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

        {/* ══ RESUME CTA ════════════════════════════════════════ */}
        <section id="resume" className="py-14">
          <div className="w-[94%] max-w-[1400px] mx-auto">
            <motion.div {...fadeUp} className="gradient-border rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 text-white"
                  style={{ background: 'linear-gradient(135deg,#7028F5,#176BFF)', boxShadow: '0 8px 32px rgba(112,40,245,0.4)' }}>
                  <FileText className="w-7 h-7" />
                </div>
                <div>
                  <div className="text-xs font-mono uppercase tracking-widest font-semibold mb-0.5" style={{ color: '#7028F5' }}>Updated Resume • PDF</div>
                  <h2 className="font-display text-xl sm:text-2xl font-extrabold text-ink">{PORTFOLIO_DATA.owner.resumeFileName}</h2>
                  <p className="text-sm text-ink-muted mt-1">Complete {PORTFOLIO_DATA.owner.experience} overview — Flutter, React.js, Django, PostgreSQL.</p>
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

        {/* ══ EDUCATION ════════════════════════════════════════ */}
        <section id="education" className="relative py-16 overflow-hidden"
          style={{ background: 'rgba(112,40,245,0.025)' }}>
          <div className="orb w-[22rem] h-[22rem] -left-40 bottom-0 opacity-12" style={{ background: 'radial-gradient(circle,#7028F5,transparent 70%)' }} />
          <div className="w-[94%] max-w-[1400px] mx-auto">
            <SectionHead index={5} eyebrow="Education" title="Academic Foundation" />
            <motion.div {...scaleIn} className="gradient-border rounded-3xl p-8 sm:p-10">
              <div className="flex flex-col sm:flex-row gap-6 items-start">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 text-white"
                  style={{ background: 'linear-gradient(135deg,#7028F5,#176BFF)', boxShadow: '0 8px 32px rgba(112,40,245,0.3)' }}>
                  <GraduationCap className="w-8 h-8" />
                </div>
                <div className="space-y-3 flex-1">
                  <div className="text-xs font-mono uppercase tracking-widest font-semibold" style={{ color: '#176BFF' }}>
                    {PORTFOLIO_DATA.education.year} • {PORTFOLIO_DATA.education.score}
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-extrabold text-ink">{PORTFOLIO_DATA.education.degree}</h2>
                  <p className="text-ink-muted font-semibold text-sm">{PORTFOLIO_DATA.education.institution}</p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {PORTFOLIO_DATA.education.highlights.map(h => (
                      <motion.span key={h} whileHover={{ scale: 1.06, y: -2 }}
                        className="skill-badge px-3 py-1.5 rounded-xl text-xs font-semibold cursor-default">{h}</motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <div className="section-divider w-[94%] max-w-[1400px] mx-auto" />

        {/* ══ CONTACT ══════════════════════════════════════════ */}
        <section id="contact" className="relative py-16 lg:py-20 overflow-hidden">
          <div className="orb w-[30rem] h-[30rem] -left-40 bottom-0 opacity-15" style={{ background: 'radial-gradient(circle,#7028F5,transparent 70%)' }} />
          <div className="orb w-[26rem] h-[26rem] -right-40 top-0 opacity-10" style={{ background: 'radial-gradient(circle,#F45BDA,transparent 70%)' }} />
          <div className="w-[94%] max-w-[1400px] mx-auto">
            <SectionHead index={6} eyebrow="Get in Touch" title="Let's Build Something Together"
              subtitle="Open to frontend, Flutter and UI/UX opportunities." center />

            <div className="gradient-border rounded-3xl p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Contact info */}
              <div className="lg:col-span-5 space-y-5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-white"
                  style={{ background: 'linear-gradient(135deg,#7028F5,#176BFF)' }}>
                  <Sparkles className="w-3.5 h-3.5" />Hire Me • Open to Opportunities
                </div>
                <h3 className="font-display text-2xl font-extrabold text-ink">{PORTFOLIO_DATA.owner.name}</h3>
                <div className="space-y-3">
                  {/* Email row */}
                  <div className="flex items-center gap-3">
                    <a href={`mailto:${PORTFOLIO_DATA.owner.email}`}
                      className="flex items-center gap-3 text-sm font-semibold text-ink hover:text-purple-brand transition-colors">
                      <span className="w-9 h-9 rounded-xl glass-chip flex items-center justify-center" style={{ color: '#7028F5' }}>
                        <Mail className="w-4 h-4" />
                      </span>
                      {PORTFOLIO_DATA.owner.email}
                    </a>
                    <button type="button" onClick={copyEmail}
                      className="w-9 h-9 rounded-xl glass-chip flex items-center justify-center text-ink-muted hover:text-purple-brand transition-colors flex-shrink-0">
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                  <AnimatePresence>
                    {copied && (
                      <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                        className="text-xs font-semibold text-green-600 pl-12">Email copied ✓</motion.div>
                    )}
                  </AnimatePresence>

                  {[
                    { href: `tel:${PORTFOLIO_DATA.owner.phone.replace(/\s+/g, '')}`, Icon: Phone, label: PORTFOLIO_DATA.owner.phone },
                    { href: '', Icon: MapPin, label: PORTFOLIO_DATA.owner.location, noLink: true },
                    { href: PORTFOLIO_DATA.owner.github, Icon: Github, label: 'GitHub' },
                    { href: PORTFOLIO_DATA.owner.portfolioUrl, Icon: Globe, label: PORTFOLIO_DATA.owner.portfolioUrl },
                  ].map(({ href, Icon, label, noLink }) => (
                    noLink
                      ? <div key={label} className="flex items-center gap-3 text-sm text-ink-muted">
                          <span className="w-9 h-9 rounded-xl glass-chip flex items-center justify-center" style={{ color: '#176BFF' }}><Icon className="w-4 h-4" /></span>{label}
                        </div>
                      : <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                          className="flex items-center gap-3 text-sm text-ink-muted hover:text-purple-brand transition-colors">
                          <span className="w-9 h-9 rounded-xl glass-chip flex items-center justify-center" style={{ color: '#7028F5' }}><Icon className="w-4 h-4" /></span>{label}
                        </a>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <a href={`mailto:${PORTFOLIO_DATA.owner.email}`}
                    className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold">
                    <Mail className="w-3.5 h-3.5" />Direct Email
                  </a>
                  <a href={`tel:${PORTFOLIO_DATA.owner.phone.replace(/\s+/g, '')}`}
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
                    value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl glass-input text-sm" />
                  <input id="contact-email" name="email" type="email" required placeholder="Your Email"
                    value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl glass-input text-sm" />
                </div>
                <textarea id="contact-message" name="message" rows={5} required
                  placeholder="Share role details or project requirements..."
                  value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl glass-input text-sm resize-none" />
                <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  className="btn-primary w-full py-4 rounded-full text-sm font-bold flex items-center justify-center gap-2">
                  <Send className="w-4 h-4" />
                  {formSent ? 'Opening your mail client ✓' : 'Send Message'}
                </motion.button>
                <p className="text-[11px] text-ink-muted text-center">Opens your email client with the message pre-filled — no data stored.</p>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* ══ FOOTER ═══════════════════════════════════════════ */}
      <footer className="py-8 border-t" style={{ borderColor: 'rgba(112,40,245,0.12)', background: 'rgba(112,40,245,0.03)' }}>
        <div className="w-[94%] max-w-[1400px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-muted">
          <div className="font-display font-bold text-ink">{PORTFOLIO_DATA.owner.name}</div>
          <div className="flex items-center gap-4">
            {[
              { href: PORTFOLIO_DATA.owner.github, Icon: Github },
              { href: `mailto:${PORTFOLIO_DATA.owner.email}`, Icon: Mail },
              { href: PORTFOLIO_DATA.owner.portfolioUrl, Icon: Globe },
            ].map(({ href, Icon }) => (
              <a key={href} href={href} target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer" className="hover:text-purple-brand transition-colors"><Icon className="w-4 h-4" /></a>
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
