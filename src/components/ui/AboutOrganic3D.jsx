import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { Download } from 'lucide-react';
import MagneticButton from '../MagneticButton';

/* Unified Obsidian Botanical Palette — Seamlessly matches SpotlightRevealHero */
const SAGE = {
  bg: '#07080a',
  card: 'rgba(15, 19, 17, 0.84)',
  primary: '#8fb379',
  light: '#a3c28d',
  olive: '#eaeddd',
  text: '#f3f4ed',
  secondary: '#9ea698',
  border: 'rgba(234, 237, 221, 0.14)',
  pillBg: 'rgba(143, 179, 121, 0.12)',
  pillHover: 'rgba(143, 179, 121, 0.24)',
  highlightBg: 'rgba(143, 179, 121, 0.18)',
};

const TECH_PILLS = [
  'React.js',
  'Flutter',
  'Dart',
  'JavaScript ES6+',
  'Python Django',
  'Neon PostgreSQL',
  'REST APIs',
];

const KEYWORD_REGEX =
  /(Flutter|Dart|React\.js|Android applications|REST API integrations|Python Django|Neon PostgreSQL|reusable UI components)/g;

const EASE_ORGANIC = [0.22, 1, 0.36, 1];

/**
 * Splits text into sentences/lines and subtly highlights key technologies
 * using soft sage backgrounds while preserving the exact original summary.
 */
function renderHighlightedLine(line, keyPrefix) {
  const parts = line.split(KEYWORD_REGEX);
  return parts.map((part, idx) => {
    const isKeyword =
      idx % 2 === 1;
    if (!isKeyword) {
      return <React.Fragment key={`${keyPrefix}-t-${idx}`}>{part}</React.Fragment>;
    }
    return (
      <span
        key={`${keyPrefix}-k-${idx}`}
        className="inline-block rounded-md px-1.5 py-0.5 mx-0.5 font-medium"
        style={{
          background: SAGE.highlightBg,
          color: SAGE.olive,
          border: `1px solid ${SAGE.border}`,
        }}
      >
        {part}
      </span>
    );
  });
}

/**
 * Reusable zero-re-render 3D tilt + soft sage spotlight card.
 * Max rotation: 4deg (desktop), reduced on tablet, disabled on mobile/touch.
 */
function OrganicTiltCard({
  children,
  className = '',
  maxTilt = 4,
  disabled = false,
  innerStyle,
}) {
  const cardRef = useRef(null);
  const spotRef = useRef(null);

  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const smoothRx = useSpring(rx, { stiffness: 170, damping: 24, mass: 0.5 });
  const smoothRy = useSpring(ry, { stiffness: 170, damping: 24, mass: 0.5 });

  const handlePointerMove = (e) => {
    if (disabled || e.pointerType === 'touch' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rx.set((0.5 - py) * 2 * maxTilt);
    ry.set((px - 0.5) * 2 * maxTilt);

    if (spotRef.current) {
      spotRef.current.style.opacity = '1';
      spotRef.current.style.background = `radial-gradient(360px circle at ${px * 100}% ${py * 100}%, rgba(169, 181, 154, 0.24), rgba(132, 151, 123, 0.08) 42%, transparent 72%)`;
    }
  };

  const handlePointerLeave = () => {
    rx.set(0);
    ry.set(0);
    if (spotRef.current) {
      spotRef.current.style.opacity = '0';
    }
  };

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        rotateX: disabled ? 0 : smoothRx,
        rotateY: disabled ? 0 : smoothRy,
        transformStyle: 'preserve-3d',
        background: SAGE.card,
        border: `1px solid ${SAGE.border}`,
        boxShadow: '0 26px 65px -28px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(234, 237, 221, 0.08)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        ...innerStyle,
      }}
      whileHover={disabled ? undefined : { y: -4 }}
      transition={{ duration: 0.35, ease: EASE_ORGANIC }}
      className={`relative rounded-[28px] overflow-hidden ${className}`}
    >
      {/* Cursor-following soft radial spotlight */}
      <div
        ref={spotRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-500"
        style={{ opacity: 0 }}
      />
      {/* Top hairline sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(169, 181, 154, 0.65), transparent)' }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

/**
 * Multi-layer 3D Profile Photo Frame with parallax & subtle breathing.
 */
function MultiLayerPhotoFrame({ photo, disabled, pointerX, pointerY, reduceMotion }) {
  const layer1X = useTransform(pointerX, [-1, 1], disabled ? [0, 0] : [-10, 10]);
  const layer1Y = useTransform(pointerY, [-1, 1], disabled ? [0, 0] : [-8, 8]);
  const layer2X = useTransform(pointerX, [-1, 1], disabled ? [0, 0] : [-5, 5]);
  const layer2Y = useTransform(pointerY, [-1, 1], disabled ? [0, 0] : [-4, 4]);
  const photoX = useTransform(pointerX, [-1, 1], disabled ? [0, 0] : [7, -7]);
  const photoY = useTransform(pointerY, [-1, 1], disabled ? [0, 0] : [6, -6]);

  return (
    <motion.div
      animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
      transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut' }}
      className="relative mx-auto w-[210px] sm:w-[238px] aspect-[4/5]"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Layer 1: Large rounded sage background frame */}
      <motion.div
        aria-hidden="true"
        style={{
          x: layer1X,
          y: layer1Y,
          background: `linear-gradient(145deg, ${SAGE.light} 0%, ${SAGE.primary} 100%)`,
          opacity: 0.42,
        }}
        animate={reduceMotion ? undefined : { scale: [1, 1.03, 1], rotate: [-2.5, -1, -2.5] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -inset-3 rounded-[30px] pointer-events-none"
      />

      {/* Layer 2: Soft translucent glass frame with animated border highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1.5 rounded-[26px]"
          style={{
            background: 'rgba(163, 194, 141, 0.12)',
            border: '1px solid rgba(234, 237, 221, 0.22)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            boxShadow: '0 18px 40px -20px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(234,237,221,0.18)',
          }}
        />

      {/* Layer 3: Original profile photograph (proportions preserved, face uncropped) */}
      <motion.div
        initial={reduceMotion ? false : { scale: 0.92, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85, delay: 0.72, ease: EASE_ORGANIC }}
        style={{
          x: photoX,
          y: photoY,
          border: `1px solid ${SAGE.border}`,
          boxShadow: '0 16px 34px -18px rgba(37, 40, 32, 0.32)',
        }}
        className="relative w-full h-full rounded-[22px] overflow-hidden bg-[#eaeae0]"
      >
        <motion.img
          src={photo}
          alt="Aarthi Karthikeyan"
          loading="lazy"
          animate={reduceMotion ? undefined : { scale: [1, 1.028, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="w-full h-full object-cover object-top select-none"
        />
        {/* Subtle organic vignette inside photo rim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'linear-gradient(180deg, transparent 68%, rgba(37, 40, 32, 0.08) 100%)',
          }}
        />
      </motion.div>
    </motion.div>
  );
}

/**
 * Interactive Story Tabs content (uses only existing verified facts from portfolio).
 */
const ABOUT_TABS = [
  { id: 'story', label: 'My Story' },
  { id: 'build', label: 'What I Build' },
  { id: 'stack', label: 'Tech Focus' },
];

const WHAT_I_BUILD = [
  { title: 'Android Mobile Apps', desc: 'Flutter & Dart apps including HRMS, Agaram Supermarket, Billing, E-Commerce, ATHIRAI, and Track & Trace.' },
  { title: 'React.js Web Interfaces', desc: 'Responsive, component-driven web UIs with dynamic filtering, smooth motion, and clean accessibility.' },
  { title: 'Django & Cloud APIs', desc: 'REST APIs backed by Neon PostgreSQL & SQL Server, deployed cleanly on Render.' },
];

/**
 * Complete Organic 3D About Me Section — Ivory Cream & Sage Green.
 */
export default function AboutOrganic3D({ owner }) {
  const sectionRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const [device, setDevice] = useState('desktop');
  const [activeTab, setActiveTab] = useState('story');

  useEffect(() => {
    const updateDevice = () => {
      const w = window.innerWidth;
      if (w < 640) setDevice('mobile');
      else if (w < 1024) setDevice('tablet');
      else setDevice('desktop');
    };
    updateDevice();
    window.addEventListener('resize', updateDevice, { passive: true });
    return () => window.removeEventListener('resize', updateDevice);
  }, []);

  const disableMouseFX = Boolean(reduceMotion) || device === 'mobile';
  const maxTilt = device === 'tablet' ? 2.2 : 4;

  /* Section-level pointer values for background parallax (zero re-renders) */
  const rawPx = useMotionValue(0);
  const rawPy = useMotionValue(0);
  const pointerX = useSpring(rawPx, { stiffness: 75, damping: 24 });
  const pointerY = useSpring(rawPy, { stiffness: 75, damping: 24 });

  const bgShiftX1 = useTransform(pointerX, [-1, 1], disableMouseFX ? [0, 0] : [-18, 18]);
  const bgShiftY1 = useTransform(pointerY, [-1, 1], disableMouseFX ? [0, 0] : [-14, 14]);
  const bgShiftX2 = useTransform(pointerX, [-1, 1], disableMouseFX ? [0, 0] : [16, -16]);
  const bgShiftY2 = useTransform(pointerY, [-1, 1], disableMouseFX ? [0, 0] : [12, -12]);

  const handleSectionMove = (e) => {
    if (disableMouseFX || !sectionRef.current || e.pointerType === 'touch') return;
    const rect = sectionRef.current.getBoundingClientRect();
    rawPx.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    rawPy.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  const handleSectionLeave = () => {
    rawPx.set(0);
    rawPy.set(0);
  };

  /* Split exact original summary into natural sentence lines */
  const summaryLines = useMemo(() => {
    return owner.summary
      .split(/(?<=\.)\s+/)
      .filter(Boolean);
  }, [owner.summary]);

  const headingChars = 'About Me'.split('');

  return (
    <motion.section
      id="about"
      ref={sectionRef}
      onPointerMove={handleSectionMove}
      onPointerLeave={handleSectionLeave}
      initial={reduceMotion ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, ease: EASE_ORGANIC }}
      className="relative overflow-hidden py-20 sm:py-24 px-5"
      style={{
        background: SAGE.bg,
        color: SAGE.text,
        perspective: '1200px',
      }}
    >
      {/* ── Subtle Moving Gradient Lighting & Floating Organic Shapes ── */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Soft blurred sage glow — top right */}
        <motion.div
          style={{
            x: bgShiftX1,
            y: bgShiftY1,
            background: 'radial-gradient(circle, rgba(169, 181, 154, 0.34), rgba(132, 151, 123, 0.08) 55%, transparent 72%)',
            filter: 'blur(42px)',
          }}
          animate={reduceMotion ? undefined : { scale: [1, 1.09, 1], opacity: [0.65, 0.9, 0.65] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full"
        />
        {/* Soft blurred olive glow — bottom left */}
        <motion.div
          style={{
            x: bgShiftX2,
            y: bgShiftY2,
            background: 'radial-gradient(circle, rgba(132, 151, 123, 0.22), transparent 68%)',
            filter: 'blur(48px)',
          }}
          animate={reduceMotion ? undefined : { scale: [1, 1.12, 1], opacity: [0.55, 0.8, 0.55] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-28 -left-24 w-[460px] h-[460px] rounded-full"
        />

        {/* Thin organic circle — slow rotation */}
        <motion.div
          style={{
            x: bgShiftX2,
            y: bgShiftY1,
            border: `1px solid ${SAGE.border}`,
          }}
          animate={reduceMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 68, repeat: Infinity, ease: 'linear' }}
          className="hidden sm:block absolute top-16 right-[14%] w-36 h-36 rounded-full"
        />

        {/* Translucent rounded square — slow vertical drift */}
        <motion.div
          style={{
            x: bgShiftX1,
            y: bgShiftY2,
            background: 'rgba(169, 181, 154, 0.14)',
            border: `1px solid ${SAGE.border}`,
          }}
          animate={reduceMotion ? undefined : { y: [0, -14, 0], rotate: [12, 20, 12] }}
          transition={{ duration: 9.5, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden sm:block absolute bottom-20 left-[6%] w-16 h-16 rounded-2xl"
        />

        {/* Minimal small rounded square — top left */}
        <motion.div
          style={{
            border: '1px solid rgba(89, 105, 79, 0.18)',
            background: 'rgba(250, 250, 246, 0.45)',
          }}
          animate={reduceMotion ? undefined : { y: [0, 10, 0], rotate: [-8, -2, -8] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden md:block absolute top-28 left-[42%] w-9 h-9 rounded-xl"
        />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto">
        {/* ── STEPS 2, 3, 4: Number "01" -> Line L→R -> "About Me" Char-by-Char ── */}
        <div className="mb-10 sm:mb-12">
          <div className="flex items-center gap-4 mb-3">
            {/* Step 2: Section number slides upward */}
            <span className="inline-block overflow-hidden">
              <motion.span
                initial={reduceMotion ? false : { y: '110%', opacity: 0 }}
                whileInView={{ y: '0%', opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55, delay: 0.12, ease: EASE_ORGANIC }}
                className="inline-block font-mono text-xs font-bold tracking-[0.26em]"
                style={{ color: SAGE.olive }}
              >
                01
              </motion.span>
            </span>

            {/* Step 3: Separator line draws left → right */}
            <motion.span
              initial={reduceMotion ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.72, delay: 0.24, ease: EASE_ORGANIC }}
              style={{
                transformOrigin: 'left',
                background: `linear-gradient(90deg, ${SAGE.primary}, ${SAGE.light}, transparent)`,
              }}
              className="h-px w-16 sm:w-24"
            />
          </div>

          {/* Step 4: "About Me" character-by-character reveal */}
          <h2
            aria-label="About Me"
            className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight"
            style={{ color: SAGE.text, letterSpacing: '-0.03em' }}
          >
            {headingChars.map((char, i) => (
              <span
                key={`c-${i}`}
                className="inline-block overflow-hidden align-top"
                style={{ paddingBottom: '0.08em', marginBottom: '-0.08em' }}
              >
                <motion.span
                  initial={reduceMotion ? false : { y: '108%', opacity: 0 }}
                  whileInView={{ y: '0%', opacity: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.58,
                    delay: 0.34 + i * 0.042,
                    ease: EASE_ORGANIC,
                  }}
                  className="inline-block"
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              </span>
            ))}
          </h2>
        </div>

        {/* ── STEP 5: Both Profile Cards with Coordinated 3D Perspective Entrance ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
          {/* LEFT CARD: Enters from left with slight initial rotation */}
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, x: -38, rotateY: 6, rotateZ: -0.8 }
            }
            whileInView={{ opacity: 1, x: 0, rotateY: 0, rotateZ: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.85, delay: 0.5, ease: EASE_ORGANIC }}
            className="lg:col-span-7"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <OrganicTiltCard
              maxTilt={maxTilt}
              disabled={disableMouseFX}
              className="h-full p-7 sm:p-10"
            >
              {/* Profile Label + thin animated sage underline */}
              <div className="inline-block mb-5">
                <motion.span
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: 0.65, ease: EASE_ORGANIC }}
                  className="block font-mono text-[11px] font-semibold uppercase tracking-[0.22em]"
                  style={{ color: SAGE.olive }}
                >
                  Profile
                </motion.span>
                <motion.span
                  initial={reduceMotion ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: 0.78, ease: EASE_ORGANIC }}
                  style={{
                    transformOrigin: 'left',
                    background: `linear-gradient(90deg, ${SAGE.primary}, ${SAGE.light})`,
                  }}
                  className="block h-[1.5px] w-full mt-1.5 rounded-full"
                />
              </div>

              <motion.h3
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65, delay: 0.72, ease: EASE_ORGANIC }}
                className="font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold leading-tight mb-6"
                style={{ color: SAGE.text, letterSpacing: '-0.025em' }}
              >
                Engineering With an Eye for Design
              </motion.h3>

              {/* Interactive Tab Switcher (Story / What I Build / Tech Focus) */}
              <div className="flex flex-wrap gap-2 mb-6" role="tablist" aria-label="About details">
                {ABOUT_TABS.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tab.id)}
                      className="relative px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors"
                      style={{
                        color: isActive ? '#0c0e0c' : '#d6dacb',
                        border: `1px solid ${isActive ? 'transparent' : SAGE.border}`,
                        background: isActive ? 'transparent' : SAGE.pillBg,
                      }}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="about-sage-tab"
                          className="absolute inset-0 rounded-full"
                          style={{ background: SAGE.olive }}
                          transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Tab Content with Smooth Animated Switch */}
              {activeTab === 'story' && (
                <div className="space-y-3.5 mb-8">
                  {summaryLines.map((line, i) => (
                    <motion.p
                      key={`line-${i}`}
                      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.45,
                        delay: i * 0.08,
                        ease: EASE_ORGANIC,
                      }}
                      className="text-sm sm:text-[15.5px] leading-[1.8]"
                      style={{ color: SAGE.secondary }}
                    >
                      {renderHighlightedLine(line, `l${i}`)}
                    </motion.p>
                  ))}
                </div>
              )}

              {activeTab === 'build' && (
                <div className="grid grid-cols-1 gap-3 mb-8">
                  {WHAT_I_BUILD.map((item, i) => (
                    <motion.div
                      key={item.title}
                      initial={reduceMotion ? false : { opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.35, delay: i * 0.06, ease: EASE_ORGANIC }}
                      className="rounded-2xl p-4"
                      style={{
                        background: 'rgba(169, 181, 154, 0.14)',
                        border: `1px solid ${SAGE.border}`,
                      }}
                    >
                      <div className="font-display font-bold text-sm mb-1" style={{ color: SAGE.text }}>
                        {item.title}
                      </div>
                      <div className="text-xs leading-relaxed" style={{ color: SAGE.secondary }}>
                        {item.desc}
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {activeTab === 'stack' && (
                <motion.div
                  initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: EASE_ORGANIC }}
                  className="mb-8 rounded-2xl p-5 space-y-2.5"
                  style={{
                    background: 'rgba(169, 181, 154, 0.14)',
                    border: `1px solid ${SAGE.border}`,
                  }}
                >
                  <div className="text-xs font-mono uppercase tracking-widest" style={{ color: SAGE.olive }}>
                    Experience Snapshot · 4 Years 3 Months
                  </div>
                  <div className="text-sm leading-relaxed" style={{ color: SAGE.secondary }}>
                    Specialized in <strong style={{ color: SAGE.text }}>Flutter & Dart</strong> Android development and{' '}
                    <strong style={{ color: SAGE.text }}>React.js</strong> front-end interfaces, backed by{' '}
                    <strong style={{ color: SAGE.text }}>Python Django</strong> REST APIs,{' '}
                    <strong style={{ color: SAGE.text }}>Neon PostgreSQL</strong>, and SQL Server.
                  </div>
                </motion.div>
              )}

              {/* Exact 7 Interactive Technology Pills */}
              <div className="flex flex-wrap gap-2.5" aria-label="Core technologies">
                {TECH_PILLS.map((tech, i) => (
                  <motion.span
                    key={tech}
                    initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.94 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.45,
                      delay: 1.05 + i * 0.055,
                      ease: EASE_ORGANIC,
                    }}
                    className="inline-block"
                  >
                    <motion.span
                      animate={
                        reduceMotion
                          ? undefined
                          : { y: [0, i % 2 === 0 ? -2.5 : 2.5, 0] }
                      }
                      transition={{
                        duration: 4.8 + i * 0.45,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      whileHover={
                        reduceMotion
                          ? undefined
                          : {
                              y: -4,
                              rotate: i % 2 === 0 ? 1.8 : -1.8,
                              backgroundColor: SAGE.pillHover,
                              boxShadow: '0 10px 22px -12px rgba(89, 105, 79, 0.4)',
                            }
                      }
                      className="inline-flex items-center px-3.5 py-2 rounded-full text-xs font-semibold cursor-default transition-colors"
                      style={{
                        background: SAGE.pillBg,
                        color: SAGE.olive,
                        border: `1px solid ${SAGE.border}`,
                      }}
                    >
                      {tech}
                    </motion.span>
                  </motion.span>
                ))}
              </div>
            </OrganicTiltCard>
          </motion.div>

          {/* RIGHT CARD: Enters from right with subtle Y-axis rotation & multi-layer 3D photo */}
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, x: 38, rotateY: -8 }
            }
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.88, delay: 0.58, ease: EASE_ORGANIC }}
            className="lg:col-span-5"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <OrganicTiltCard
              maxTilt={maxTilt}
              disabled={disableMouseFX}
              className="h-full p-7 sm:p-9 flex flex-col items-center justify-center text-center gap-6"
            >
              <MultiLayerPhotoFrame
                photo={owner.photo}
                disabled={disableMouseFX}
                pointerX={pointerX}
                pointerY={pointerY}
                reduceMotion={reduceMotion}
              />

              <div className="space-y-1.5 mt-2">
                <div
                  className="font-display font-bold text-xl tracking-tight"
                  style={{ color: SAGE.text }}
                >
                  Aarthi Karthikeyan
                </div>
                <div
                  className="font-mono text-[11px] uppercase tracking-[0.18em]"
                  style={{ color: SAGE.secondary }}
                >
                  Flutter · React · UI/UX
                </div>
                <div className="pt-1.5 flex items-center justify-center gap-2">
                  <span
                    className="w-2 h-2 rounded-full animate-pulse"
                    style={{ background: SAGE.primary }}
                  />
                  <span
                    className="font-mono text-[11px] font-medium"
                    style={{ color: SAGE.olive }}
                  >
                    Available for hire
                  </span>
                </div>
              </div>

              <MagneticButton className="w-full max-w-[260px]" strength={10}>
                <motion.a
                  href={owner.resumeUrl}
                  download={owner.resumeFileName}
                  whileHover={
                    reduceMotion
                      ? undefined
                      : {
                          scale: 1.025,
                          boxShadow: '0 14px 28px -12px rgba(89, 105, 79, 0.45)',
                        }
                  }
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center justify-center gap-2 w-full rounded-full px-6 py-3 text-xs font-semibold tracking-wide transition-colors focus-visible:outline-none"
                  style={{
                    background: '#eaeddd',
                    color: '#111410',
                    border: '1px solid #eaeddd',
                  }}
                >
                  <Download className="w-3.5 h-3.5" />
                  Download Resume
                </motion.a>
              </MagneticButton>
            </OrganicTiltCard>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
