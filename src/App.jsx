import React, { useEffect, useRef, useState, Suspense, useMemo } from 'react';
import { motion, useScroll, useSpring, useInView, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Download, ArrowRight, Mail, Phone, MapPin, Github, Globe,
  GraduationCap, Briefcase, Code2, Smartphone, Server, Database,
  Palette, Wrench, Maximize2, CheckCircle2, Send, FileText, Menu, X,
  Sparkles, Layers, Zap, Award, Copy, Linkedin, ChevronDown,
  Figma, Braces, Cpu, Compass, Images,
} from 'lucide-react';

import { PORTFOLIO_DATA }   from './data/portfolioData';
import HeroOrb3D             from './three/HeroOrb3D';
import DeviceMockup3D        from './three/DeviceMockup3D';
import ProjectModal          from './components/ProjectModal';
import TiltCard              from './components/TiltCard';
import AnimatedStat          from './components/AnimatedStat';
import CustomCursor          from './components/CustomCursor';
import CinematicIntro        from './components/CinematicIntro';
import MagneticButton        from './components/MagneticButton';
import AgaramGallery         from './components/AgaramGallery';
import ScreenshotGallery     from './components/ScreenshotGallery';

gsap.registerPlugin(ScrollTrigger);

/* ─── constants ─────────────────────────────────────────────── */
const CATEGORY_ICONS = {
  Frontend: Code2, Mobile: Smartphone, Backend: Server,
  Database: Database, 'UI/UX': Palette, Tools: Wrench,
};
const CATEGORY_COLORS = {
  Frontend:'#7657FF', Mobile:'#00D5FF', Backend:'#8B5CF6',
  Database:'#6366F1', 'UI/UX':'#A78BFA', Tools:'#5B21B6',
};

/* ─── animation presets ─────────────────────────────────────── */
const fadeUp = {
  initial:{ opacity:0, y:28 },
  whileInView:{ opacity:1, y:0 },
  viewport:{ once:true, amount:0.15 },
  transition:{ duration:0.6, ease:[0.22,1,0.36,1] },
};
const fadeLeft = {
  initial:{ opacity:0, x:-32 },
  whileInView:{ opacity:1, x:0 },
  viewport:{ once:true, amount:0.15 },
  transition:{ duration:0.65, ease:[0.22,1,0.36,1] },
};
const fadeRight = {
  initial:{ opacity:0, x:32 },
  whileInView:{ opacity:1, x:0 },
  viewport:{ once:true, amount:0.15 },
  transition:{ duration:0.65, ease:[0.22,1,0.36,1] },
};
const scaleIn = {
  initial:{ opacity:0, scale:0.9 },
  whileInView:{ opacity:1, scale:1 },
  viewport:{ once:true, amount:0.2 },
  transition:{ duration:0.55, ease:[0.22,1,0.36,1] },
};
const stagger = (i,base=fadeUp) => ({
  ...base,
  transition:{ ...base.transition, delay: i*0.08 },
});

/* ─── Typewriter ─────────────────────────────────────────────── */
function TypewriterRoles({ roles }) {
  const [idx,setIdx]=useState(0);
  const [text,setText]=useState('');
  const [del,setDel]=useState(false);
  useEffect(()=>{
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(reduced){setText(roles[0]);return;}
    const full=roles[idx%roles.length];
    if(!del&&text===full){const t=setTimeout(()=>setDel(true),1900);return()=>clearTimeout(t);}
    if(del&&text===''){setDel(false);setIdx(i=>(i+1)%roles.length);return;}
    const t=setTimeout(()=>setText(del?full.slice(0,text.length-1):full.slice(0,text.length+1)),del?34:60);
    return()=>clearTimeout(t);
  },[text,del,idx,roles]);
  return <span className="text-neon font-mono">{text}<span className="type-caret"/></span>;
}

/* ─── Tech marquee ───────────────────────────────────────────── */
function TechMarquee() {
  const items=['Flutter','Dart','React.js','JavaScript ES6+','Python','Django',
    'Neon PostgreSQL','REST APIs','Android','HTML5','CSS3','Git','UI/UX','SQL Server','Render'];
  const row=[...items,...items];
  return (
    <div className="relative py-4 border-y border-white/[0.07] overflow-hidden" style={{background:'rgba(255,255,255,0.025)'}}>
      <div className="absolute left-0 inset-y-0 w-20 bg-gradient-to-r from-void to-transparent z-10 pointer-events-none"/>
      <div className="absolute right-0 inset-y-0 w-20 bg-gradient-to-l from-void to-transparent z-10 pointer-events-none"/>
      <div className="animate-marquee flex w-max gap-3">
        {row.map((t,i)=>(
          <span key={`${t}${i}`} className="px-4 py-1.5 rounded-full glass-chip text-xs font-mono font-semibold text-muted whitespace-nowrap flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-primary"/>{t}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─── Section heading ────────────────────────────────────────── */
function SectionHead({ index, eyebrow, title, subtitle, icon:Icon, center=false }) {
  return (
    <motion.div {...fadeUp} className={`mb-10 ${center?'text-center':''}`}>
      <div className={`inline-flex items-center gap-2.5 mb-3 ${center?'justify-center':''}`}>
        <span className="font-mono text-xs font-bold text-neon tracking-[0.3em] neon-flicker">{String(index).padStart(2,'0')}</span>
        <span className="h-px w-8 bg-gradient-to-r from-neon to-transparent"/>
        {Icon&&<Icon className="w-3.5 h-3.5 text-primary"/>}
        <span className="text-xs font-bold text-primary uppercase tracking-[0.22em]">{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight heading-underline animated">
        {title}
      </h2>
      {subtitle&&<p className="text-muted text-sm mt-2 max-w-xl">{subtitle}</p>}
    </motion.div>
  );
}

/* ─── Project info card (no screenshots) ────────────────────── */
function ProjectInfoCard({ project, onExpand }) {
  return (
    <div className="glass-card rounded-3xl p-6 flex flex-col h-full card-glow">
      {/* Decorative top banner */}
      <div className="rounded-2xl mb-4 overflow-hidden relative"
        style={{ height:'160px', background:`linear-gradient(135deg,${project.secondary||'#17152A'}cc,${project.accent||'#7657FF'}22)` }}>
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center"
            style={{background:`${project.accent||'#7657FF'}20`,border:`1px solid ${project.accent||'#7657FF'}50`}}>
            {project.device==='laptop' ? <Code2 className="w-7 h-7" style={{color:project.accent||'#7657FF'}}/> : <Smartphone className="w-7 h-7" style={{color:project.accent||'#7657FF'}}/>}
          </div>
          <span className="text-xs font-mono font-bold text-white/60 text-center leading-tight">{project.subtitle}</span>
        </div>
        {/* Animated gradient shimmer */}
        <div className="absolute inset-0 opacity-20"
          style={{background:`linear-gradient(45deg,transparent 30%,${project.accent||'#7657FF'}40 50%,transparent 70%)`,animation:'img-shimmer 2.5s linear infinite',backgroundSize:'400px 100%'}}/>
      </div>
      <div className="text-[10px] font-mono uppercase tracking-wider text-neon font-semibold">{project.subtitle}</div>
      <h3 className="font-display text-lg font-bold text-white mt-1 mb-2">{project.title}</h3>
      <p className="text-xs text-muted leading-relaxed mb-4 flex-1">{project.description}</p>
      <div className="space-y-3">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map(t=>(
            <span key={t} className="px-2.5 py-1 rounded-lg glass-chip text-[10px] font-semibold text-primary">{t}</span>
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={()=>onExpand(project)}
            className="flex-1 py-2.5 rounded-xl bg-primary text-white text-xs font-bold shadow-glowPrimary hover:bg-[#6447e0] transition-colors flex items-center justify-center gap-1.5">
            <Maximize2 className="w-3.5 h-3.5"/>Details
          </button>
          <a href={PORTFOLIO_DATA.owner.github} target="_blank" rel="noopener noreferrer"
            className="px-3.5 py-2.5 rounded-xl glass-chip text-white hover:border-neon/50 hover:text-neon transition-colors flex items-center justify-center">
            <Github className="w-4 h-4"/>
          </a>
        </div>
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
  const [athiraiIdx,      setAthiraiIdx]      = useState(0);
  const [showIntro, setShowIntro] = useState(()=>
    typeof window!=='undefined'?!sessionStorage.getItem('intro-seen'):false
  );
  const [activeSection, setActiveSection] = useState('home');
  const [isMobile, setIsMobile] = useState(()=>
    typeof window!=='undefined'?window.innerWidth<768:false
  );
  const [form,     setForm]     = useState({name:'',email:'',message:''});
  const [formSent, setFormSent] = useState(false);
  const [copied,   setCopied]   = useState(false);

  const mouseRef    = useRef({x:0,y:0});
  const timelineRef = useRef(null);
  const skillsRef   = useRef(null);
  const contactRef  = useRef(null);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress,{stiffness:120,damping:28,mass:0.4});

  const heroRoles = useMemo(()=>[
    'Flutter Developer','Frontend Developer','UI/UX Designer',
    'Android App Developer','React.js Developer',
  ],[]);

  /* resize */
  useEffect(()=>{
    const r=()=>setIsMobile(window.innerWidth<768);
    window.addEventListener('resize',r);
    return()=>window.removeEventListener('resize',r);
  },[]);

  /* mouse */
  useEffect(()=>{
    const m=e=>{
      mouseRef.current.x=(e.clientX/window.innerWidth)*2-1;
      mouseRef.current.y=-(e.clientY/window.innerHeight)*2+1;
    };
    window.addEventListener('mousemove',m,{passive:true});
    return()=>window.removeEventListener('mousemove',m);
  },[]);

  /* active section */
  useEffect(()=>{
    const ids=PORTFOLIO_DATA.navItems.map(i=>i.id);
    const obs=new IntersectionObserver(
      entries=>entries.forEach(e=>{if(e.isIntersecting)setActiveSection(e.target.id);}),
      {rootMargin:'-40% 0px -55% 0px'}
    );
    ids.forEach(id=>{const el=document.getElementById(id);if(el)obs.observe(el);});
    return()=>obs.disconnect();
  },[]);

  /* GSAP — experience timeline */
  useEffect(()=>{
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(reduced||!timelineRef.current)return;
    const ctx=gsap.context(()=>{
      gsap.from('.exp-item',{
        x:-40,opacity:0,duration:0.7,stagger:0.12,ease:'power3.out',
        scrollTrigger:{trigger:timelineRef.current,start:'top 82%',once:true},
      });
    },timelineRef);
    return()=>ctx.revert();
  },[]);

  /* GSAP — skills stagger */
  useEffect(()=>{
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(reduced||!skillsRef.current)return;
    const ctx=gsap.context(()=>{
      gsap.from('.skill-card',{
        y:30,opacity:0,duration:0.6,stagger:0.08,ease:'power2.out',
        scrollTrigger:{trigger:skillsRef.current,start:'top 78%',once:true},
      });
    },skillsRef);
    return()=>ctx.revert();
  },[]);

  /* GSAP — contact section */
  useEffect(()=>{
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(reduced||!contactRef.current)return;
    const ctx=gsap.context(()=>{
      gsap.from('.contact-item',{
        y:20,opacity:0,duration:0.55,stagger:0.1,ease:'power2.out',
        scrollTrigger:{trigger:contactRef.current,start:'top 80%',once:true},
      });
    },contactRef);
    return()=>ctx.revert();
  },[]);

  const finishIntro=()=>{sessionStorage.setItem('intro-seen','1');setShowIntro(false);};
  const finishIntroToProjects=()=>{
    sessionStorage.setItem('intro-seen','1');setShowIntro(false);
    setTimeout(()=>document.getElementById('projects')?.scrollIntoView({behavior:'smooth'}),120);
  };

  const handleSubmit=e=>{
    e.preventDefault();
    const sub=encodeURIComponent(`Portfolio Contact — ${form.name}`);
    const bod=encodeURIComponent(`From: ${form.name} (${form.email})\n\n${form.message}`);
    window.location.href=`mailto:${PORTFOLIO_DATA.owner.email}?subject=${sub}&body=${bod}`;
    setFormSent(true);setForm({name:'',email:'',message:''});
    setTimeout(()=>setFormSent(false),5000);
  };

  const copyEmail=async()=>{
    try{await navigator.clipboard.writeText(PORTFOLIO_DATA.owner.email);setCopied(true);setTimeout(()=>setCopied(false),2200);}catch{}
  };

  const athiraiProject = PORTFOLIO_DATA.projects[0];
  const agaramProject  = PORTFOLIO_DATA.projects[1];
  const stdProjects    = PORTFOLIO_DATA.projects.slice(2);

  /* ── RENDER ─────────────────────────────────────────────────── */
  return (
    <div className="relative min-h-screen bg-void text-white">
      <CustomCursor/>
      <div className="noise-overlay"/>
      {showIntro&&<CinematicIntro onComplete={finishIntro} onExploreProjects={finishIntroToProjects}/>}

      {/* scroll bar */}
      <motion.div style={{scaleX:progress}}
        className="fixed top-0 left-0 right-0 h-[2px] origin-left z-[95] bg-gradient-to-r from-primary via-neon to-primary"/>

      {/* ══════════════════════════════════════════════
          NAV
      ══════════════════════════════════════════════ */}
      <motion.header
        initial={{y:-64,opacity:0}}
        animate={{y:0,opacity:1}}
        transition={{duration:0.7,ease:[0.22,1,0.36,1]}}
        className="sticky top-0 z-50 glass-nav">
        <div className="w-[94%] max-w-[1400px] mx-auto h-14 flex items-center justify-between gap-4">
          <a href="#home" className="flex items-center gap-2.5 group flex-shrink-0">
            <motion.div whileHover={{scale:1.1,rotate:5}} transition={{type:'spring',stiffness:400,damping:15}}
              className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-neon/80 font-display font-extrabold text-sm flex items-center justify-center shadow-glowPrimary">
              AK
            </motion.div>
            <div className="hidden sm:block">
              <div className="font-display font-bold text-sm text-white group-hover:text-neon transition-colors leading-none">
                AARTHI KARTHIKEYAN
              </div>
              <div className="text-[10px] text-primary font-semibold">{PORTFOLIO_DATA.owner.experience}</div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-0.5 px-2.5 py-1.5 rounded-full glass-chip">
            {PORTFOLIO_DATA.navItems.map(item=>(
              <a key={item.id} href={`#${item.id}`}
                className={`relative px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${activeSection===item.id?'text-white':'text-muted hover:text-white'}`}>
                {activeSection===item.id&&(
                  <motion.span layoutId="nav-pill"
                    transition={{type:'spring',stiffness:380,damping:30}}
                    className="absolute inset-0 rounded-full bg-primary/30 border border-primary/50"/>
                )}
                <span className="relative">{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a href={PORTFOLIO_DATA.owner.resumeViewUrl} target="_blank" rel="noopener noreferrer"
              className="hidden sm:inline-flex btn-shimmer items-center gap-2 px-4 py-2 rounded-full bg-primary text-white text-xs font-bold shadow-glowPrimary hover:bg-[#6447e0] transition-all">
              <Download className="w-3.5 h-3.5"/><span>Resume</span>
            </a>
            <a href={PORTFOLIO_DATA.owner.github} target="_blank" rel="noopener noreferrer"
              className="hidden sm:flex w-9 h-9 rounded-xl glass-chip items-center justify-center text-muted hover:text-neon hover:border-neon/50 transition-colors">
              <Github className="w-4 h-4"/>
            </a>
            <button type="button" onClick={()=>setMobileMenuOpen(v=>!v)} aria-label="Menu"
              className="lg:hidden p-2.5 rounded-xl glass-chip text-neon">
              {mobileMenuOpen?<X className="w-5 h-5"/>:<Menu className="w-5 h-5"/>}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen&&(
            <motion.div initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}}
              exit={{opacity:0,height:0}}
              className="lg:hidden glass-panel mx-4 mb-4 rounded-2xl px-4 py-4 space-y-1 overflow-hidden">
              {PORTFOLIO_DATA.navItems.map(item=>(
                <a key={item.id} href={`#${item.id}`} onClick={()=>setMobileMenuOpen(false)}
                  className={`block px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${activeSection===item.id?'bg-primary/25 text-neon':'text-white hover:bg-primary/15 hover:text-neon'}`}>
                  {item.label}
                </a>
              ))}
              <a href={PORTFOLIO_DATA.owner.resumeViewUrl} target="_blank" rel="noopener noreferrer"
                className="mt-2 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-primary text-white text-sm font-bold">
                <Download className="w-4 h-4"/>View Resume
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <main className="relative">

        {/* ══════════════════════════════════════════════
            HERO
        ══════════════════════════════════════════════ */}
        <section id="home" className="relative overflow-hidden min-h-[calc(100vh-3.5rem)] flex items-center py-10">
          <div className="absolute inset-0 grid-backdrop pointer-events-none"/>
          <div className="aura-orb -top-40 -left-40 w-[32rem] h-[32rem] bg-primary/18 bg-drift"/>
          <div className="aura-orb top-1/3 -right-40 w-[28rem] h-[28rem] bg-neon/10"/>
          <div className="aura-orb bottom-0 left-1/2 -translate-x-1/2 w-[40rem] h-[18rem] bg-primary/8"/>

          <div className="relative w-[94%] max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* LEFT */}
            <motion.div initial={{opacity:0,x:-40}} animate={{opacity:1,x:0}}
              transition={{duration:0.9,ease:[0.22,1,0.36,1]}} className="space-y-5 order-2 lg:order-1">

              <motion.div initial={{opacity:0,scale:0.8}} animate={{opacity:1,scale:1}}
                transition={{delay:0.2,duration:0.5}}>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-chip text-xs font-bold text-neon glow-ring">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"/>
                  Available for Opportunities
                </div>
              </motion.div>

              <div>
                <motion.h1
                  initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}
                  transition={{delay:0.3,duration:0.7,ease:[0.22,1,0.36,1]}}
                  className="font-display text-4xl sm:text-5xl xl:text-[3.6rem] font-extrabold tracking-tight leading-[1.06] text-gradient">
                  AARTHI<br/>KARTHIKEYAN
                </motion.h1>
              </div>

              <motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}}
                transition={{delay:0.45,duration:0.6}}
                className="font-display text-xl sm:text-2xl font-bold text-white/90">
                Building Digital Experiences.
              </motion.div>

              <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.6,duration:0.5}}
                className="flex items-center gap-2 min-h-[26px]">
                <TypewriterRoles roles={heroRoles}/>
              </motion.div>

              <motion.p initial={{opacity:0,y:12}} animate={{opacity:1,y:0}}
                transition={{delay:0.65,duration:0.6}}
                className="text-muted text-sm sm:text-base leading-relaxed max-w-lg">
                {PORTFOLIO_DATA.owner.summary}
              </motion.p>

              {/* Stats */}
              <motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}}
                transition={{delay:0.75,duration:0.6}}
                className="grid grid-cols-3 gap-3 max-w-sm">
                {[{v:'4+',l:'Years Exp'},{v:'5',l:'Projects'},{v:'13+',l:'Technologies'}].map(({v,l},i)=>(
                  <motion.div key={l} whileHover={{y:-3,scale:1.04}} transition={{type:'spring',stiffness:400,damping:20}}
                    className="bento-cell rounded-2xl px-3 py-3 text-center">
                    <div className="font-display text-xl font-extrabold text-white">{v}</div>
                    <div className="text-[10px] font-semibold text-muted mt-0.5 leading-tight">{l}</div>
                  </motion.div>
                ))}
              </motion.div>

              {/* CTAs */}
              <motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}}
                transition={{delay:0.85,duration:0.6}}
                className="flex flex-wrap gap-3 pt-1">
                <MagneticButton>
                  <a href={PORTFOLIO_DATA.owner.resumeUrl} download={PORTFOLIO_DATA.owner.resumeFileName}
                    className="btn-shimmer inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-primary text-white font-bold text-sm shadow-glowPrimary hover:bg-[#6447e0] transition-all">
                    <Download className="w-4 h-4"/>Download Resume
                  </a>
                </MagneticButton>
                <MagneticButton>
                  <a href="#projects"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full glass-chip text-white font-bold text-sm hover:border-neon/60 hover:text-neon transition-all">
                    Explore My Work<ArrowRight className="w-4 h-4"/>
                  </a>
                </MagneticButton>
                <MagneticButton>
                  <a href="#contact"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-neon/25 text-neon font-bold text-sm hover:border-neon/55 hover:bg-neon/5 transition-all">
                    Contact Me
                  </a>
                </MagneticButton>
              </motion.div>

              {/* Social */}
              <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1,duration:0.5}}
                className="flex items-center gap-3 pt-1">
                {[
                  {href:PORTFOLIO_DATA.owner.github,Icon:Github,label:'GitHub'},
                  {href:`mailto:${PORTFOLIO_DATA.owner.email}`,Icon:Mail,label:'Email'},
                  {href:PORTFOLIO_DATA.owner.portfolioUrl,Icon:Globe,label:'Portfolio'},
                ].map(({href,Icon,label})=>(
                  <a key={label} href={href} target={href.startsWith('http')?'_blank':undefined}
                    rel="noopener noreferrer" title={label}
                    className="w-9 h-9 rounded-xl glass-chip flex items-center justify-center text-muted hover:text-neon hover:border-neon/50 transition-colors">
                    <Icon className="w-4 h-4"/>
                  </a>
                ))}
              </motion.div>
            </motion.div>

            {/* RIGHT — 3D orb */}
            <div className="relative order-1 lg:order-2">
              {/* Floating tech tiles */}
              {[
                {Icon:Smartphone,label:'Flutter',   pos:'top-4 left-0',      delay:'chip-float-delay-1'},
                {Icon:Braces,    label:'Dart',      pos:'top-10 right-0',    delay:'chip-float-delay-2'},
                {Icon:Code2,     label:'React.js',  pos:'bottom-24 left-2',  delay:'chip-float-delay-3'},
                {Icon:Server,    label:'Django',    pos:'bottom-6 right-4',  delay:'chip-float-delay-4'},
                {Icon:Database,  label:'PostgreSQL',pos:'top-1/2 -right-2',  delay:'chip-float-delay-1'},
                {Icon:Palette,   label:'UI/UX',     pos:'bottom-40 right-10',delay:'chip-float-delay-2'},
              ].map(({Icon,label,pos,delay})=>(
                <div key={label} className={`absolute ${pos} z-10 pointer-events-none hidden sm:block`}>
                  <div className={`tech-tile chip-float ${delay} rounded-2xl px-3 py-2 flex items-center gap-2`}>
                    <Icon className="w-3.5 h-3.5 text-neon"/>
                    <span className="text-xs font-bold text-white/90">{label}</span>
                  </div>
                </div>
              ))}

              <Suspense fallback={
                <div className="w-full h-[340px] sm:h-[460px] lg:h-[520px] flex items-center justify-center">
                  <div className="w-48 h-48 rounded-full bg-primary/20 blur-2xl animate-pulse"/>
                </div>
              }>
                <HeroOrb3D mouseRef={mouseRef} isMobile={isMobile}/>
              </Suspense>

              {/* Floating info panels */}
              <div className="absolute bottom-6 left-0 z-10 pointer-events-none hidden sm:block">
                <div className="glass-chip chip-float chip-float-delay-2 rounded-2xl px-4 py-3 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-primary/20 border border-primary/40 flex items-center justify-center"><Cpu className="w-3.5 h-3.5 text-neon"/></div>
                  <div><div className="text-xs font-bold text-white">Cross-Platform Mobile</div><div className="text-[10px] text-muted">Flutter • Dart • Android</div></div>
                </div>
              </div>
              <div className="absolute top-6 left-6 z-10 pointer-events-none hidden md:block">
                <div className="glass-chip chip-float chip-float-delay-4 rounded-2xl px-4 py-3 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-neon/15 border border-neon/40 flex items-center justify-center"><Figma className="w-3.5 h-3.5 text-neon"/></div>
                  <div><div className="text-xs font-bold text-white">UI/UX Design</div><div className="text-[10px] text-muted">Pixel-perfect interfaces</div></div>
                </div>
              </div>
              <div className="absolute top-1/3 -right-1 z-10 pointer-events-none hidden lg:block">
                <div className="glass-chip chip-float chip-float-delay-1 rounded-2xl px-4 py-3 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-primary/20 border border-primary/40 flex items-center justify-center"><Server className="w-3.5 h-3.5 text-neon"/></div>
                  <div><div className="text-xs font-bold text-white">Full-Stack Ready</div><div className="text-[10px] text-muted">Django • PostgreSQL • REST</div></div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-1 text-muted">
            <span className="text-[9px] font-mono uppercase tracking-[0.35em]">Scroll</span>
            <ChevronDown className="w-4 h-4 scroll-cue-dot text-neon"/>
          </div>
        </section>

        <TechMarquee/>

        {/* ══════════════════════════════════════════════
            ABOUT — BENTO GRID
        ══════════════════════════════════════════════ */}
        <section id="about" className="relative py-14 lg:py-16 overflow-hidden">
          <div className="aura-orb -left-48 top-1/4 w-[28rem] h-[28rem] bg-primary/12"/>
          <div className="w-[94%] max-w-[1400px] mx-auto">
            <SectionHead index={1} eyebrow="About Me" icon={Compass}
              title="Engineering With an Eye for Design"
              subtitle="Who I am and what I bring to your team."/>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              {/* Photo */}
              <motion.div {...fadeLeft} className="md:col-span-4 bento-cell rounded-3xl p-5 flex flex-col items-center gap-4 group">
                <div className="relative">
                  <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-primary/50 via-neon/25 to-primary/40 blur-xl opacity-60 group-hover:opacity-90 transition-opacity"/>
                  <img src={PORTFOLIO_DATA.owner.photo} alt={PORTFOLIO_DATA.owner.name}
                    className="relative w-52 h-60 object-cover object-top rounded-3xl border border-white/15 img-reveal loaded"/>
                  <div className="absolute -bottom-3 -right-2 glass-chip rounded-xl px-2.5 py-1.5 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"/>
                    <span className="text-[10px] font-bold text-white">Open to Work</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2.5 w-full">
                  <div className="glass-chip rounded-xl px-3 py-2 text-center">
                    <div className="text-[9px] font-mono text-muted uppercase tracking-wider">Location</div>
                    <div className="text-xs font-bold text-white mt-0.5">{PORTFOLIO_DATA.owner.location}</div>
                  </div>
                  <div className="glass-chip rounded-xl px-3 py-2 text-center">
                    <div className="text-[9px] font-mono text-muted uppercase tracking-wider">Degree</div>
                    <div className="text-xs font-bold text-white mt-0.5">M.Sc. 83%</div>
                  </div>
                </div>
                <a href={PORTFOLIO_DATA.owner.resumeUrl} download={PORTFOLIO_DATA.owner.resumeFileName}
                  className="btn-shimmer w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-primary text-white font-bold text-sm shadow-glowPrimary hover:bg-[#6447e0] transition-all">
                  <Download className="w-4 h-4"/>Download Resume
                </a>
              </motion.div>

              {/* Bio */}
              <motion.div {...fadeRight} className="md:col-span-8 bento-cell rounded-3xl p-6 sm:p-7 space-y-4">
                <div className="flex items-center gap-2"><Sparkles className="w-4 h-4 text-primary"/>
                  <span className="text-xs font-bold text-primary uppercase tracking-[0.2em]">Profile</span>
                </div>
                <h3 className="font-display text-2xl font-extrabold text-white">{PORTFOLIO_DATA.owner.name}</h3>
                <p className="text-muted text-sm leading-relaxed">{PORTFOLIO_DATA.owner.summary}</p>
                <div className="flex flex-wrap gap-2">
                  {PORTFOLIO_DATA.heroBadges.map((b,i)=>(
                    <span key={b} className={`px-3 py-1.5 rounded-xl glass-chip text-[11px] font-semibold text-white/90 hover:border-primary/50 hover:text-neon transition-colors chip-float chip-float-delay-${(i%4)+1}`}>{b}</span>
                  ))}
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-muted">
                  <Award className="w-4 h-4 text-neon"/>
                  M.Sc. Software Systems (5-Year Integrated) • 83% Distinction — Kongu Engineering College
                </div>
              </motion.div>

              {/* Stat tiles */}
              {[
                {value:4,suffix:'+',label:'Years Experience',Icon:Briefcase},
                {value:5,suffix:'',label:'Major Projects',Icon:Zap},
                {value:13,suffix:'+',label:'Technologies',Icon:Layers},
                {value:5,suffix:'',label:'Companies',Icon:Award},
              ].map(({value,suffix,label,Icon},i)=>(
                <motion.div key={label} {...stagger(i,scaleIn)} className="md:col-span-3 bento-cell rounded-2xl p-5 flex flex-col gap-2">
                  <Icon className="w-5 h-5 text-neon"/>
                  <AnimatedStat value={value} suffix={suffix}/>
                  <div className="text-[11px] font-semibold text-muted">{label}</div>
                </motion.div>
              ))}

              {/* Specialisation */}
              {[
                {Icon:Smartphone,title:'Cross-Platform Mobile',desc:'Flutter & Dart Android applications with 60fps UIs and clean state management.'},
                {Icon:Code2,title:'Modern Frontend',desc:'React.js web interfaces with reusable, maintainable component architecture.'},
                {Icon:Server,title:'API Integration',desc:'Python Django REST APIs backed by Neon PostgreSQL, deployed on Render.'},
              ].map(({Icon,title,desc},i)=>(
                <motion.div key={title} {...stagger(i,fadeUp)} className="md:col-span-4 bento-cell rounded-2xl p-5 flex gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-neon"/>
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white mb-1">{title}</div>
                    <div className="text-[11px] text-muted leading-relaxed">{desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <div className="section-divider w-[94%] max-w-[1400px] mx-auto"/>

        {/* ══════════════════════════════════════════════
            SKILLS
        ══════════════════════════════════════════════ */}
        <section id="skills" className="relative py-14 lg:py-16 overflow-hidden" style={{background:'rgba(255,255,255,0.015)'}}>
          <div className="aura-orb -right-40 top-10 w-[26rem] h-[26rem] bg-neon/10"/>
          <div className="w-[94%] max-w-[1400px] mx-auto">
            <SectionHead index={2} eyebrow="Technical Skills" icon={Layers}
              title="Core Technologies & Engineering Stack"
              subtitle="Interactive glass skill cards — hover to explore."/>

            <div className="flex flex-wrap justify-center gap-2.5 mb-8">
              {['Flutter','Dart','Android Development','React.js','JavaScript','HTML5','CSS3',
                'Python','Django','SQL','REST API','UI/UX Design','Figma','Git'].map((s,i)=>(
                <TiltCard key={s} maxTilt={10}
                  className={`glass-chip rounded-2xl px-4 py-2 cursor-default chip-float chip-float-delay-${(i%4)+1}`}>
                  <span className="text-sm font-semibold text-white/90 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-neon shadow-glowNeon"/>{s}
                  </span>
                </TiltCard>
              ))}
            </div>

            <div ref={skillsRef} className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {PORTFOLIO_DATA.skillCategories.map((cat,i)=>{
                const Icon=CATEGORY_ICONS[cat.title]||Code2;
                const color=CATEGORY_COLORS[cat.title]||'#7657FF';
                return (
                  <TiltCard key={cat.title} className="skill-card glass-card card-glow rounded-3xl p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-2xl flex items-center justify-center"
                          style={{background:`${color}20`,border:`1px solid ${color}50`,boxShadow:`0 0 20px -6px ${color}60`}}>
                          <Icon className="w-5 h-5" style={{color}}/>
                        </div>
                        <h3 className="font-display text-lg font-bold text-white">{cat.title}</h3>
                      </div>
                      <span className="font-mono text-[10px] font-bold text-muted/60 tracking-widest">
                        {String(i+1).padStart(2,'0')}
                      </span>
                    </div>
                    <div className="h-px" style={{background:`linear-gradient(90deg,${color}50,${color}20,transparent)`}}/>
                    <div className="flex flex-wrap gap-2">
                      {cat.items.map(skill=>(
                        <motion.span key={skill} whileHover={{scale:1.08,y:-2}}
                          className="px-3 py-1.5 rounded-xl glass-chip text-xs font-semibold text-white/90 hover:text-neon transition-colors cursor-default">
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </TiltCard>
                );
              })}
            </div>
          </div>
        </section>

        <div className="section-divider w-[94%] max-w-[1400px] mx-auto"/>

        {/* ══════════════════════════════════════════════
            EXPERIENCE
        ══════════════════════════════════════════════ */}
        <section id="experience" className="relative py-14 lg:py-16 overflow-hidden">
          <div className="aura-orb -left-40 top-1/4 w-[26rem] h-[26rem] bg-primary/10"/>
          <div className="w-[94%] max-w-[1400px] mx-auto">
            <SectionHead index={3} eyebrow="Career Timeline" icon={Briefcase}
              title="Professional Experience"/>

            <div ref={timelineRef} className="relative">
              <div className="absolute left-4 sm:left-6 top-2 bottom-2 w-[2px] bg-gradient-to-b from-primary via-neon/50 to-primary/15 rounded-full"/>
              <div className="space-y-5">
                {PORTFOLIO_DATA.experience.map((exp,ei)=>(
                  <div key={`${exp.company}${exp.period}`} className="exp-item relative pl-12 sm:pl-16">
                    <div className="absolute left-[9px] sm:left-[17px] top-6 w-3.5 h-3.5 rounded-full bg-primary timeline-node z-10"/>
                    <div className="glass-card card-glow rounded-3xl p-6 sm:p-7 hover:border-primary/35 transition-colors">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-2">
                          <span className="px-3 py-1 rounded-full text-xs font-bold text-white"
                            style={{background:'rgba(118,87,255,0.18)',border:'1px solid rgba(118,87,255,0.4)'}}>
                            {exp.period}
                          </span>
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${ei===0?'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40':'glass-chip text-neon'}`}>
                            {exp.badge}
                          </span>
                        </div>
                      </div>
                      <h3 className="font-display text-xl font-bold text-white">{exp.role}</h3>
                      <p className="text-sm font-semibold text-primary mb-3">{exp.company}</p>
                      <ul className="space-y-1.5 text-sm text-muted mb-4">
                        {exp.responsibilities.map(r=>(
                          <li key={r} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-neon flex-shrink-0 mt-0.5"/>{r}
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {exp.stack.map(tech=>(
                          <span key={tech} className="px-2.5 py-1 rounded-lg glass-chip text-[11px] font-semibold text-white/80">{tech}</span>
                        ))}
                      </div>
                      {exp.apps&&(
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3 pt-3 border-t border-white/[0.07]">
                          {exp.apps.map(app=>(
                            <motion.div key={app.name} whileHover={{y:-2}} className="rounded-2xl p-3.5 hover:border-neon/35 transition-colors"
                              style={{background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.09)'}}>
                              <div className="text-xs font-bold text-white mb-1">{app.name}</div>
                              <div className="text-[11px] text-muted leading-relaxed mb-2">{app.blurb}</div>
                              <div className="flex flex-wrap gap-1">
                                {app.stack.map(t=><span key={t} className="px-1.5 py-0.5 rounded-md text-[9px] font-mono text-primary" style={{background:'rgba(118,87,255,0.15)'}}>{t}</span>)}
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className="section-divider w-[94%] max-w-[1400px] mx-auto"/>

        {/* ══════════════════════════════════════════════
            PROJECTS — with real screenshot galleries
        ══════════════════════════════════════════════ */}
        <section id="projects" className="relative py-14 lg:py-16 overflow-hidden" style={{background:'rgba(255,255,255,0.015)'}}>
          <div className="aura-orb -right-40 top-10 w-[28rem] h-[28rem] bg-neon/8"/>
          <div className="w-[94%] max-w-[1400px] mx-auto">
            <SectionHead index={4} eyebrow="Featured Projects" icon={Zap}
              title="Project Showcase"
              subtitle="Every screenshot is real and clickable. Tap any image to open fullscreen."/>

            {/* ── ATHIRAI ───────────────────────────────── */}
            <motion.div {...fadeUp} className="glass-emerald rounded-3xl p-6 sm:p-8 mb-6">
              {/* Header */}
              <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold text-[#f6e29c]"
                    style={{background:'rgba(212,175,55,0.15)',border:'1px solid rgba(212,175,55,0.4)'}}>
                    <Sparkles className="w-3.5 h-3.5"/>Luxury Heritage • 4 Original Screens
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#f6e29c]">{athiraiProject.title}</h3>
                  <p className="text-emerald-50/80 text-sm max-w-2xl leading-relaxed">{athiraiProject.description}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {athiraiProject.stack.map(t=>(
                    <span key={t} className="px-3 py-1 rounded-full bg-white/10 border border-[#d4af37]/35 text-xs font-mono text-[#f6e29c]">{t}</span>
                  ))}
                </div>
              </div>

              {/* Two columns: screenshots + info */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Real screenshot gallery */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#d4af37] uppercase tracking-widest">
                    <Images className="w-3.5 h-3.5"/>
                    {athiraiProject.screenshots.length} Screenshots — Click to enlarge
                  </div>
                  <ScreenshotGallery
                    screenshots={athiraiProject.screenshots}
                    accentColor="#d4af37"
                    accentColor2="#064e3b"
                    deviceType="phone"
                  />
                </div>

                {/* Info panel */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="space-y-2">
                    {athiraiProject.highlights.map(hl=>(
                      <div key={hl} className="flex items-start gap-2 text-sm text-[#f6e29c]">
                        <CheckCircle2 className="w-4 h-4 text-[#d4af37] flex-shrink-0 mt-0.5"/>{hl}
                      </div>
                    ))}
                  </div>
                  {/* Screen list */}
                  <div>
                    <div className="text-xs font-mono uppercase tracking-widest text-[#d4af37] font-bold mb-2">App Screens</div>
                    {athiraiProject.screenshots.map((s,si)=>(
                      <div key={s.label} className="flex items-center gap-2.5 py-1">
                        <span className="font-mono text-[10px] text-[#d4af37]/60">{String(si+1).padStart(2,'0')}</span>
                        <div className="h-px flex-1 bg-white/[0.08]"/>
                        <span className="text-[11px] font-semibold text-emerald-100">{s.label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <button type="button" onClick={()=>setSelectedProject(athiraiProject)}
                      className="btn-shimmer inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm hover:scale-105 transition-transform"
                      style={{background:'linear-gradient(to right,#f6e29c,#d4af37)',color:'#04241a'}}>
                      <Maximize2 className="w-4 h-4"/>Full Details
                    </button>
                    <a href={PORTFOLIO_DATA.owner.github} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 border border-[#d4af37]/40 text-[#f6e29c] font-bold text-sm hover:bg-white/20 transition-colors">
                      <Github className="w-4 h-4"/>GitHub
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* ── AGARAM ────────────────────────────────── */}
            <motion.div {...fadeUp} className="glass-agaram rounded-3xl p-6 sm:p-8 mb-6">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold text-cyan-300"
                    style={{background:'rgba(0,213,255,0.12)',border:'1px solid rgba(0,213,255,0.4)'}}>
                    🛒 Neon Grocery Experience • Flutter + Django + Neon DB
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">{agaramProject.title}</h3>
                  <p className="text-emerald-50/80 text-sm max-w-2xl leading-relaxed">{agaramProject.description}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {agaramProject.stack.map(t=>(
                    <span key={t} className="px-3 py-1 rounded-full bg-white/10 border border-cyan-400/35 text-xs font-mono text-cyan-200">{t}</span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 space-y-4">
                  {agaramProject.screenshots.length > 0 ? (
                    <>
                      <div className="flex items-center gap-2 text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest">
                        <Images className="w-3.5 h-3.5"/>
                        {agaramProject.screenshots.length} Screenshots — Click to enlarge
                      </div>
                      <ScreenshotGallery
                        screenshots={agaramProject.screenshots}
                        accentColor="#00d5ff"
                        accentColor2="#064e3b"
                        deviceType="phone"
                      />
                    </>
                  ) : (
                    <>
                      {/* Fallback: AgaramGallery placeholder until images are copied */}
                      <div className="flex items-center gap-2 text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest mb-3">
                        <Images className="w-3.5 h-3.5"/>Screenshots — Add images to public/assets/images/agaram/
                      </div>
                      <AgaramGallery screenshots={[]} onExpand={()=>setSelectedProject(agaramProject)}/>
                    </>
                  )}
                </div>
                <div className="lg:col-span-5 space-y-4">
                  <div className="space-y-2">
                    {agaramProject.highlights.map(hl=>(
                      <div key={hl} className="flex items-start gap-2.5 text-sm text-emerald-100">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5"/>{hl}
                      </div>
                    ))}
                  </div>
                  {agaramProject.screenshots.length > 0 && (
                    <div>
                      <div className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-bold mb-2">App Screens</div>
                      {agaramProject.screenshots.map((s,si)=>(
                        <div key={s.label} className="flex items-center gap-2.5 py-1">
                          <span className="font-mono text-[10px] text-cyan-400/60">{String(si+1).padStart(2,'0')}</span>
                          <div className="h-px flex-1 bg-white/[0.08]"/>
                          <span className="text-[11px] font-semibold text-emerald-100">{s.label}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="flex flex-wrap gap-3 pt-1">
                    <button type="button" onClick={()=>setSelectedProject(agaramProject)}
                      className="btn-shimmer inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm hover:scale-105 transition-transform"
                      style={{background:'linear-gradient(to right,#34d399,#00d5ff)',color:'#030f0b'}}>
                      <Maximize2 className="w-4 h-4"/>Full Details
                    </button>
                    <a href={PORTFOLIO_DATA.owner.github} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 border border-cyan-400/35 text-white font-bold text-sm hover:bg-white/20 transition-colors">
                      <Github className="w-4 h-4"/>GitHub
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* ── Standard projects ─────────────────────── */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {stdProjects.map((proj,pi)=>(
                <motion.div key={proj.id} {...stagger(pi,fadeUp)}>
                  <TiltCard className="h-full">
                    <ProjectInfoCard project={proj} onExpand={setSelectedProject}/>
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <div className="section-divider w-[94%] max-w-[1400px] mx-auto"/>

        {/* ══════════════════════════════════════════════
            RESUME CTA
        ══════════════════════════════════════════════ */}
        <section id="resume" className="py-12">
          <div className="w-[94%] max-w-[1400px] mx-auto">
            <motion.div {...fadeUp} className="gradient-border p-7 sm:p-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-glowPrimary"
                  style={{background:'linear-gradient(135deg,#7657FF,rgba(0,213,255,0.7))'}}>
                  <FileText className="w-7 h-7 text-white"/>
                </div>
                <div>
                  <div className="text-xs font-mono uppercase tracking-widest text-neon font-semibold">Updated Resume • PDF</div>
                  <h2 className="font-display text-xl sm:text-2xl font-extrabold text-white mt-0.5">{PORTFOLIO_DATA.owner.resumeFileName}</h2>
                  <p className="text-sm text-muted mt-1">
                    Complete overview of {PORTFOLIO_DATA.owner.experience} experience across Flutter, React.js, Django and Neon PostgreSQL.
                  </p>
                </div>
              </div>
              <a href={PORTFOLIO_DATA.owner.resumeUrl} download={PORTFOLIO_DATA.owner.resumeFileName}
                className="btn-shimmer inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-primary text-white font-bold text-sm shadow-glowPrimary hover:bg-[#6447e0] transition-all flex-shrink-0">
                <Download className="w-4 h-4"/>Download Resume
              </a>
            </motion.div>
          </div>
        </section>

        <div className="section-divider w-[94%] max-w-[1400px] mx-auto"/>

        {/* ══════════════════════════════════════════════
            EDUCATION
        ══════════════════════════════════════════════ */}
        <section id="education" className="relative py-14 lg:py-16 overflow-hidden" style={{background:'rgba(255,255,255,0.015)'}}>
          <div className="aura-orb -left-40 bottom-0 w-[24rem] h-[24rem] bg-primary/10"/>
          <div className="w-[94%] max-w-[1400px] mx-auto">
            <SectionHead index={5} eyebrow="Education" icon={GraduationCap} title="Academic Foundation"/>
            <motion.div {...scaleIn} className="gradient-border rounded-3xl p-8 sm:p-10">
              <div className="flex flex-col sm:flex-row gap-6 items-start">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-glowPrimary"
                  style={{background:'rgba(118,87,255,0.15)',border:'1px solid rgba(118,87,255,0.35)'}}>
                  <GraduationCap className="w-8 h-8 text-neon"/>
                </div>
                <div className="space-y-3 flex-1">
                  <div className="text-xs font-mono uppercase tracking-widest text-neon font-semibold">
                    {PORTFOLIO_DATA.education.year} • {PORTFOLIO_DATA.education.score}
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-extrabold text-white">{PORTFOLIO_DATA.education.degree}</h2>
                  <p className="text-muted font-semibold text-sm">{PORTFOLIO_DATA.education.institution}</p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {PORTFOLIO_DATA.education.highlights.map(h=>(
                      <motion.span key={h} whileHover={{scale:1.06,y:-2}}
                        className="px-3 py-1.5 rounded-xl glass-chip text-xs font-semibold text-white/90 hover:border-neon/50 hover:text-neon transition-colors cursor-default">
                        {h}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <div className="section-divider w-[94%] max-w-[1400px] mx-auto"/>

        {/* ══════════════════════════════════════════════
            CONTACT
        ══════════════════════════════════════════════ */}
        <section id="contact" className="relative py-14 lg:py-20 overflow-hidden">
          <div className="aura-orb -left-40 bottom-0  w-[30rem] h-[30rem] bg-primary/14"/>
          <div className="aura-orb -right-40 top-0    w-[26rem] h-[26rem] bg-neon/10"/>
          <div className="w-[94%] max-w-[1400px] mx-auto">
            <SectionHead index={6} eyebrow="Get in Touch" icon={Mail} center
              title="Let's Build Something Together"
              subtitle="Open to frontend, Flutter and UI/UX opportunities."/>

            <div ref={contactRef} className="gradient-border rounded-3xl p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Contact info */}
              <div className="lg:col-span-5 space-y-5">
                <div className="contact-item inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-white"
                  style={{background:'rgba(118,87,255,0.2)',border:'1px solid rgba(118,87,255,0.4)'}}>
                  <Sparkles className="w-3.5 h-3.5 text-neon"/>Hire Me • Open to Opportunities
                </div>
                <h3 className="contact-item font-display text-2xl sm:text-3xl font-extrabold text-white">{PORTFOLIO_DATA.owner.name}</h3>

                <div className="space-y-3">
                  <div className="contact-item flex items-center gap-3">
                    <a href={`mailto:${PORTFOLIO_DATA.owner.email}`}
                      className="flex items-center gap-3 text-sm font-semibold text-white hover:text-neon transition-colors">
                      <span className="w-9 h-9 rounded-xl glass-chip flex items-center justify-center text-primary"><Mail className="w-4 h-4"/></span>
                      {PORTFOLIO_DATA.owner.email}
                    </a>
                    <button type="button" onClick={copyEmail}
                      className="w-9 h-9 rounded-xl glass-chip text-neon hover:border-neon/50 transition-colors flex items-center justify-center flex-shrink-0">
                      <Copy className="w-4 h-4"/>
                    </button>
                  </div>
                  <AnimatePresence>
                    {copied&&(
                      <motion.div initial={{opacity:0,y:-4}} animate={{opacity:1,y:0}} exit={{opacity:0}}
                        className="text-xs font-semibold text-emerald-400 pl-12">Email copied ✓</motion.div>
                    )}
                  </AnimatePresence>

                  {[
                    {href:`tel:${PORTFOLIO_DATA.owner.phone.replace(/\s+/g,'')}`,Icon:Phone,label:PORTFOLIO_DATA.owner.phone},
                    {href:'',Icon:MapPin,label:PORTFOLIO_DATA.owner.location,noLink:true},
                    {href:PORTFOLIO_DATA.owner.github,Icon:Github,label:'GitHub — Portfolio Source'},
                    {href:PORTFOLIO_DATA.owner.portfolioUrl,Icon:Globe,label:PORTFOLIO_DATA.owner.portfolioUrl},
                  ].map(({href,Icon,label,noLink})=>(
                    noLink
                      ? <div key={label} className="contact-item flex items-center gap-3 text-sm text-muted">
                          <span className="w-9 h-9 rounded-xl glass-chip flex items-center justify-center text-primary"><Icon className="w-4 h-4"/></span>{label}
                        </div>
                      : <a key={label} href={href} target={href.startsWith('http')?'_blank':undefined} rel="noopener noreferrer"
                          className="contact-item flex items-center gap-3 text-sm text-muted hover:text-neon transition-colors">
                          <span className="w-9 h-9 rounded-xl glass-chip flex items-center justify-center text-primary"><Icon className="w-4 h-4"/></span>{label}
                        </a>
                  ))}
                  {PORTFOLIO_DATA.owner.linkedin&&(
                    <a href={PORTFOLIO_DATA.owner.linkedin} target="_blank" rel="noopener noreferrer"
                      className="contact-item flex items-center gap-3 text-sm text-muted hover:text-neon transition-colors">
                      <span className="w-9 h-9 rounded-xl glass-chip flex items-center justify-center text-primary"><Linkedin className="w-4 h-4"/></span>LinkedIn
                    </a>
                  )}
                </div>

                <div className="contact-item flex flex-wrap gap-3 pt-1">
                  <a href={`mailto:${PORTFOLIO_DATA.owner.email}`}
                    className="btn-shimmer inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-white text-xs font-bold shadow-glowPrimary hover:bg-[#6447e0] transition-colors">
                    <Mail className="w-3.5 h-3.5"/>Direct Email
                  </a>
                  <a href={`tel:${PORTFOLIO_DATA.owner.phone.replace(/\s+/g,'')}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-chip text-neon text-xs font-bold hover:border-neon/50 transition-colors">
                    <Phone className="w-3.5 h-3.5"/>Direct Call
                  </a>
                  <a href={PORTFOLIO_DATA.owner.github} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-chip text-white text-xs font-bold hover:border-neon/50 transition-colors">
                    <Github className="w-3.5 h-3.5"/>GitHub
                  </a>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input id="contact-name" name="name" type="text" required placeholder="Your Name"
                    value={form.name} onChange={e=>setForm({...form,name:e.target.value})}
                    className="w-full px-4 py-3.5 rounded-xl glass-input text-sm"/>
                  <input id="contact-email" name="email" type="email" required placeholder="Your Email"
                    value={form.email} onChange={e=>setForm({...form,email:e.target.value})}
                    className="w-full px-4 py-3.5 rounded-xl glass-input text-sm"/>
                </div>
                <textarea id="contact-message" name="message" rows={5} required
                  placeholder="Share role details or project requirements..."
                  value={form.message} onChange={e=>setForm({...form,message:e.target.value})}
                  className="w-full px-4 py-3.5 rounded-xl glass-input text-sm resize-none"/>
                <motion.button type="submit"
                  whileHover={{scale:1.02}} whileTap={{scale:0.98}}
                  className="btn-shimmer w-full py-4 rounded-full text-white font-bold text-sm flex items-center justify-center gap-2 shadow-glowPrimary"
                  style={{background:'linear-gradient(to right,#7657FF,rgba(0,213,255,0.85))'}}>
                  <Send className="w-4 h-4"/>
                  {formSent?'Opening your mail client ✓':'Send Message'}
                </motion.button>
                <p className="text-[11px] text-muted text-center">
                  Opens your email client with the message pre-filled — no data stored.
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* ══════════════════════════════════════════════
          FOOTER
      ══════════════════════════════════════════════ */}
      <footer className="border-t border-white/[0.07] py-7">
        <div className="w-[94%] max-w-[1400px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
          <div className="font-display font-bold text-white">{PORTFOLIO_DATA.owner.name}</div>
          <div className="flex items-center gap-4">
            {[
              {href:PORTFOLIO_DATA.owner.github,Icon:Github},
              {href:`mailto:${PORTFOLIO_DATA.owner.email}`,Icon:Mail},
              {href:PORTFOLIO_DATA.owner.portfolioUrl,Icon:Globe},
            ].map(({href,Icon})=>(
              <a key={href} href={href} target={href.startsWith('http')?'_blank':undefined}
                rel="noopener noreferrer"
                className="hover:text-neon transition-colors"><Icon className="w-4 h-4"/></a>
            ))}
          </div>
          <div>© 2026 {PORTFOLIO_DATA.owner.name}. All rights reserved.</div>
        </div>
      </footer>

      {selectedProject&&(
        <ProjectModal project={selectedProject} onClose={()=>setSelectedProject(null)}/>
      )}
    </div>
  );
}
