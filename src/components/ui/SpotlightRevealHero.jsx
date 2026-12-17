import { useEffect, useRef, useState } from 'react';
import { motion, useAnimationFrame, useInView, useReducedMotion } from 'framer-motion';
import { Download, Mail, Github, Linkedin, ArrowUpRight, Layers, ChevronLeft, ChevronRight } from 'lucide-react';
import { CHARRED, BLOOM, SPRITE } from './spotlightAssets';
import { useTheme } from '../../context/ThemeContext';

/* Spotlight reveal hero tailored for Aarthi Karthikeyan's portfolio.
   Two pixel-aligned photos (charred branch & blooming mossy wildflowers) sit stacked.
   A radial mask on the upper blooming photo acts as the wandering lamp beam.
   Hovering the round pale-stone CTA button releases real flower petals cut from the sprite. */

const GROUND = '#07080a';
const IMAGE_RATIO = 2720 / 1536;

const BRANCH = [
  [0.16, 0.78],
  [0.3, 0.67],
  [0.42, 0.56],
  [0.52, 0.44],
  [0.62, 0.34],
  [0.74, 0.31],
  [0.86, 0.26],
];
const REST = [0.58, 0.37];

const BEAM =
  'radial-gradient(circle var(--r, 0px) at var(--sx,50%) var(--sy,44%), #000 0%, #000 32%, rgba(0,0,0,0.72) 52%, rgba(0,0,0,0.36) 70%, rgba(0,0,0,0.1) 86%, transparent 100%)';

const HEADLINE_FADE =
  'radial-gradient(125% 150% at 80% 85%, #000 36%, rgba(0,0,0,0.78) 62%, rgba(0,0,0,0.5) 100%)';

const SPRITE_COLS = 4;
const SPRITE_ROWS = 3;
const BLOSSOM_CELLS = 10;
const LEAF_CELLS = [10, 11];

const GRAIN =
  'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'140\' height=\'140\'%3E%3Cfilter id=\'k\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'1.1\' numOctaves=\'1\' stitchTiles=\'stitch\'/%3E%3CfeColorMatrix type=\'saturate\' values=\'0\'/%3E%3CfeComponentTransfer%3E%3CfeFuncR type=\'linear\' slope=\'3\' intercept=\'-1\'/%3E%3CfeFuncG type=\'linear\' slope=\'3\' intercept=\'-1\'/%3E%3CfeFuncB type=\'linear\' slope=\'3\' intercept=\'-1\'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width=\'140\' height=\'140\' filter=\'url(%23k)\'/%3E%3C/svg%3E")';

const MAX_FLOWERS = 24;
const BURST = 12;
const TRICKLE = 2;
const TRICKLE_EVERY = 460;
const GRAVITY = 200;
const FALL_MAX = 74;

const EASE = [0.22, 1, 0.36, 1];

const STYLES = `
@media (max-height: 600px) and (min-width: 560px) {
  .spotlight-hero .spotlight-layout { padding: 18px 32px; }
  .spotlight-hero .spotlight-heading { padding: 22px 0 16px; }
  .spotlight-hero .spotlight-heading h1 { font-size: clamp(30px,5vw,54px); }
  .spotlight-hero .spotlight-layout p { font-size: 13px; max-width: 45ch; line-height: 1.45; }
  .spotlight-hero .spotlight-action { margin-top: 16px; }
  .spotlight-hero .brd-cta { width: 100px; height: 100px; font-size: 12px; }
}

.brd-cta { isolation: isolate; }
.brd-cta .brd-stone {
  position: absolute; inset: 0; z-index: -1; overflow: hidden;
  border-radius: 54% 46% 51% 49% / 48% 54% 46% 52%;
  background:
    radial-gradient(70% 62% at 34% 27%, #fbfaf2 0%, rgba(251, 250, 242, 0) 72%),
    radial-gradient(85% 80% at 72% 80%, #dde2cb 0%, rgba(221, 226, 203, 0) 74%),
    #eaeddd;
  transform: rotate(-8deg);
  animation: brd-breathe 6.5s ease-in-out infinite alternate paused;
}
.brd-cta .brd-stone::before {
  content: ""; position: absolute; inset: 0;
  background: radial-gradient(80% 72% at 40% 32%, #fffdf3 0%, rgba(255, 253, 243, 0) 76%);
  opacity: 0; transition: opacity 600ms ease;
}
.brd-cta .brd-grain {
  position: absolute; inset: 0;
  background-image: ${GRAIN};
  mix-blend-mode: multiply; opacity: 0.13;
}
.brd-cta:hover .brd-stone, .brd-cta:focus-visible .brd-stone { animation-play-state: running; }
.brd-cta:hover .brd-stone::before, .brd-cta:focus-visible .brd-stone::before { opacity: 1; }
.brd-cta:focus-visible { outline: none; }
.brd-cta:focus-visible .brd-stone { outline: 2px solid rgba(234, 237, 221, 0.7); outline-offset: 5px; }
@keyframes brd-breathe {
  0% { border-radius: 54% 46% 51% 49% / 48% 54% 46% 52%; }
  35% { border-radius: 49% 51% 46% 54% / 53% 47% 54% 46%; }
  70% { border-radius: 52% 48% 55% 45% / 46% 52% 49% 51%; }
  100% { border-radius: 47% 53% 50% 50% / 52% 46% 53% 48%; }
}

.brd-petal {
  position: absolute; left: 0; top: 0; display: block;
  background-image: url(${SPRITE});
  background-size: ${SPRITE_COLS * 100}% ${SPRITE_ROWS * 100}%;
  background-position: var(--bp);
  background-repeat: no-repeat;
}
.brd-petal::after {
  content: ""; position: absolute; inset: 0;
  background-image: ${GRAIN};
  mix-blend-mode: overlay; opacity: 0.42;
  -webkit-mask-image: url(${SPRITE}); mask-image: url(${SPRITE});
  -webkit-mask-size: ${SPRITE_COLS * 100}% ${SPRITE_ROWS * 100}%; mask-size: ${SPRITE_COLS * 100}% ${SPRITE_ROWS * 100}%;
  -webkit-mask-position: var(--bp); mask-position: var(--bp);
  -webkit-mask-repeat: no-repeat; mask-repeat: no-repeat;
}
@media (prefers-reduced-motion: reduce) {
  .brd-cta .brd-stone { animation: none; }
  .brd-cta .brd-stone::before { transition: none; }
}
`;

function branchY(x) {
  if (x <= BRANCH[0][0]) return BRANCH[0][1];
  for (let i = 1; i < BRANCH.length; i++) {
    const [x1, y1] = BRANCH[i];
    if (x <= x1) {
      const [x0, y0] = BRANCH[i - 1];
      return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
    }
  }
  return BRANCH[BRANCH.length - 1][1];
}

export function SpotlightRevealHero({
  lines = [
    ['Aarthi', 'Karthikeyan.'],
    ['Code', 'that', 'blooms.'],
  ],
  subtitle = 'Flutter Android Mobile Application Developer · React.js · Python Django',
  description = 'Software Developer with 4 Years 3 Months of experience crafting high-performance Android applications, modern React.js web interfaces, and scalable backend systems.',
  ctaLine1 = 'View',
  ctaLine2 = 'Projects',
  ctaHref = '#projects',
  resumeUrl,
  resumeFileName,
  photo,
  email,
  github,
  linkedin,
  projects = [],
  featuredProject,
  onPreviewProject,
  spotlightSize = 1,
  speed = 1,
}) {
  const { light } = useTheme();
  const reduced = !!useReducedMotion();
  const stage = useRef(null);
  const target = useRef({ x: 0.58, y: 0.37 });
  const current = useRef({ x: 0.58, y: 0.37 });
  const grabbed = useRef(false);
  const start = useRef(null);
  const bloomLoaded = useRef(false);
  const bloomImg = useRef(null);
  const size = useRef({ w: 0, h: 0 });

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      size.current = { w: entry.contentRect.width, h: entry.contentRect.height };
    });
    observer.observe(el);
    if (bloomImg.current?.complete && bloomImg.current.naturalWidth > 0) {
      bloomLoaded.current = true;
    }
    return () => observer.disconnect();
  }, []);

  const viewRef = useRef(null);
  const inView = useInView(viewRef, { amount: 0.05 });
  const heroProjects = projects.length > 0 ? projects : featuredProject ? [featuredProject] : [];
  const [heroProjIdx, setHeroProjIdx] = useState(0);
  const [heroScreenIdx, setHeroScreenIdx] = useState(0);
  const activeHeroProj = heroProjects[heroProjIdx] || featuredProject;
  const heroScreens = activeHeroProj?.screenshots || [];

  useEffect(() => {
    setHeroScreenIdx(0);
  }, [heroProjIdx]);

  useEffect(() => {
    if (reduced || heroProjects.length === 0) return undefined;
    const timer = setInterval(() => {
      setHeroScreenIdx((prev) => {
        if (heroScreens.length > 1 && prev + 1 < heroScreens.length) {
          return prev + 1;
        }
        setHeroProjIdx((p) => (p + 1) % heroProjects.length);
        return 0;
      });
    }, 3000);
    return () => clearInterval(timer);
  }, [reduced, heroProjects.length, heroScreens.length]);

  useAnimationFrame((t) => {
    if (!inView) return;
    const el = stage.current;
    const { w, h } = size.current;
    if (!el || !w || !h) return;

    const shownW = Math.max(w, h * IMAGE_RATIO);
    const shownH = shownW / IMAGE_RATIO;
    const offX = (w - shownW) / 2;
    const offY = (h - shownH) / 2;
    const toStage = (xi, yi) => ({
      x: (offX + xi * shownW) / w,
      y: (offY + yi * shownH) / h,
    });

    if (!reduced && start.current === null) {
      if (!bloomLoaded.current) return;
      start.current = t;
    }

    const run =
      reduced || start.current === null
        ? 1
        : Math.max(0, Math.min(1, (t - start.current - 250) / 1600));
    const e = 1 - Math.pow(1 - run, 3);
    const full = Math.max(190, Math.min(420, w * 0.28)) * Math.max(0.25, spotlightSize);

    if (reduced && !grabbed.current) {
      const rest = toStage(REST[0], REST[1]);
      target.current.x = rest.x;
      target.current.y = rest.y;
    } else if (!grabbed.current) {
      const visibleFrom = -offX / shownW;
      const visibleTo = (w - offX) / shownW;
      const margin = (visibleTo - visibleFrom) * 0.12;
      const from = Math.max(h > w ? 0.5 : 0.22, visibleFrom + margin);
      const to = Math.min(0.76, visibleTo - margin);
      const xi = from + (to - from) * (0.5 + 0.5 * Math.sin((t * speed) / 5200));
      const yi = branchY(xi) + Math.sin((t * speed) / 2300) * 0.05;
      const wander = toStage(xi, yi);
      target.current.x = -0.08 + (wander.x + 0.08) * e;
      target.current.y = 0.6 + (wander.y - 0.6) * e;
    }

    const k = (reduced && !grabbed.current) || run < 1 ? 1 : 0.075;
    current.current.x += (target.current.x - current.current.x) * k;
    current.current.y += (target.current.y - current.current.y) * k;
    el.style.setProperty('--sx', `${(current.current.x * 100).toFixed(2)}%`);
    el.style.setProperty('--sy', `${(current.current.y * 100).toFixed(2)}%`);
    el.style.setProperty('--r', `${(full * e).toFixed(1)}px`);
  });

  const lead = (clientX, clientY) => {
    if (reduced) return;
    const el = stage.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    grabbed.current = true;
    target.current.x = (clientX - r.left) / r.width;
    target.current.y = (clientY - r.top) / r.height;
  };

  /* Flower petal burst physics */
  const cta = useRef(null);
  const field = useRef(null);
  const flowers = useRef([]);
  const loop = useRef(0);
  const lastFrame = useRef(0);
  const trickle = useRef(undefined);
  const lastCell = useRef(-1);

  useEffect(() => {
    if (reduced) return;
    const img = new Image();
    img.src = SPRITE;
  }, [reduced]);

  const fly = (now) => {
    const dt = Math.min(0.05, (now - lastFrame.current) / 1000);
    lastFrame.current = now;
    const alive = [];
    for (const f of flowers.current) {
      const age = (now - f.born) / 1000;
      if (age >= f.life) {
        f.el.remove();
        continue;
      }
      if (age < 0) {
        alive.push(f);
        continue;
      }
      f.vy += GRAVITY * dt;
      f.vx *= 1 - 1.3 * dt;
      f.vy *= 1 - 1.1 * dt;
      if (f.vy > FALL_MAX) f.vy += (FALL_MAX - f.vy) * Math.min(1, 5 * dt);
      f.x += f.vx * dt;
      f.y += f.vy * dt;
      f.spin *= 1 - 0.4 * dt;
      f.rot += f.spin * dt;
      const drift = Math.sin(age * f.sway + f.phase) * 9 * Math.min(1, age * 1.2);
      const turn = 0.68 + 0.32 * Math.cos(age * f.flutter + f.phase);
      const open = 1 - Math.pow(1 - Math.min(1, age / 0.35), 3);
      const k = age / f.life;
      const fade = Math.min(1, age / 0.14) * (k < 0.6 ? 1 : 1 - (k - 0.6) / 0.4);
      f.el.style.transform = `translate3d(${(f.x + drift).toFixed(1)}px, ${f.y.toFixed(1)}px, 0) rotate(${f.rot.toFixed(1)}deg) scale(${(0.55 + 0.45 * open).toFixed(3)}) scaleX(${turn.toFixed(3)})`;
      f.el.style.opacity = (fade * (0.72 + 0.28 * f.depth)).toFixed(3);
      alive.push(f);
    }
    flowers.current = alive;
    loop.current = alive.length ? requestAnimationFrame(fly) : 0;
  };

  const release = (count) => {
    const layer = field.current;
    const button = cta.current;
    if (reduced || !layer || !button) return;
    const w = button.offsetWidth;
    const h = button.offsetHeight;
    const now = performance.now();
    const n = Math.min(count, MAX_FLOWERS - flowers.current.length);
    for (let i = 0; i < n; i++) {
      const leaf = Math.random() < 0.1;
      let cell = leaf
        ? LEAF_CELLS[Math.floor(Math.random() * LEAF_CELLS.length)]
        : Math.floor(Math.random() * BLOSSOM_CELLS);
      if (cell === lastCell.current) cell = leaf ? cell : (cell + 1) % BLOSSOM_CELLS;
      lastCell.current = cell;
      const col = cell % SPRITE_COLS;
      const row = Math.floor(cell / SPRITE_COLS);
      const depth = Math.random();
      const pSize = (18 + 18 * Math.pow(depth, 0.85)) * (leaf ? 0.75 : 1);
      const el = document.createElement('span');
      el.className = 'brd-petal';
      el.style.width = el.style.height = `${pSize.toFixed(1)}px`;
      el.style.marginLeft = el.style.marginTop = `${(-pSize / 2).toFixed(1)}px`;
      el.style.setProperty(
        '--bp',
        `${((col / (SPRITE_COLS - 1)) * 100).toFixed(2)}% ${((row / (SPRITE_ROWS - 1)) * 100).toFixed(2)}%`
      );
      el.style.zIndex = String(Math.round(depth * 10));
      if (depth < 0.3) el.style.filter = `blur(${(((0.3 - depth) / 0.3) * 0.9).toFixed(2)}px)`;
      const theta = -Math.PI * (0.08 + Math.random() * 0.68);
      const x = w / 2 + Math.cos(theta) * w * 0.26;
      const y = h / 2 + Math.sin(theta) * h * 0.26;
      const angle = theta + (Math.random() - 0.5) * 0.6;
      const vel = (235 + Math.random() * 105) * (0.8 + 0.3 * depth);
      const rot = Math.random() * 360;
      el.style.opacity = '0';
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg) scale(0.55)`;
      layer.appendChild(el);
      flowers.current.push({
        el,
        x,
        y,
        vx: Math.cos(angle) * vel,
        vy: Math.sin(angle) * vel,
        rot,
        spin: (Math.random() - 0.5) * (leaf ? 260 : 170),
        born: now + (count > TRICKLE ? i * 26 : i * 120),
        life: 2.5 + Math.random() * 0.8,
        sway: 2.2 + Math.random() * 2,
        flutter: 3 + Math.random() * 3.5,
        phase: Math.random() * Math.PI * 2,
        depth,
      });
    }
    if (!loop.current && flowers.current.length) {
      lastFrame.current = now;
      loop.current = requestAnimationFrame(fly);
    }
  };

  const stopTrickle = () => {
    window.clearInterval(trickle.current);
    trickle.current = undefined;
  };

  const bloom = () => {
    release(BURST);
    stopTrickle();
    trickle.current = window.setInterval(() => release(TRICKLE), TRICKLE_EVERY);
  };

  useEffect(
    () => () => {
      window.clearInterval(trickle.current);
      cancelAnimationFrame(loop.current);
      for (const f of flowers.current) f.el.remove();
      flowers.current = [];
    },
    []
  );

  const entrance = (delay, origin) => ({
    initial: reduced ? false : { opacity: 0, ...origin },
    whileInView: { opacity: 1, x: 0, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: reduced ? { duration: 0 } : { duration: 0.85, ease: EASE, delay },
  });

  return (
    <section
      id="home"
      ref={viewRef}
      className="spotlight-hero relative w-full min-w-0 overflow-hidden"
      style={{ background: light ? '#f4faf5' : GROUND }}
    >
      <style>{STYLES}</style>
      <div
        ref={stage}
        data-slot="spotlight-stage"
        onPointerMove={(e) => {
          if (e.target.closest?.('.brd-cta')) return;
          lead(e.clientX, e.clientY);
        }}
        onTouchMove={(e) => {
          const t = e.touches[0];
          if (t) lead(t.clientX, t.clientY);
        }}
        className="relative min-h-[100svh] w-full touch-pan-y select-none"
        style={{
          '--sx': '58%',
          '--sy': '37%',
          '--r': reduced ? '390px' : '0px',
        }}
      >
        {/* Background Layer: Pale Green & White Botanical or Obsidian Spotlight */}
        {light ? (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 80% 65% at 72% 28%, rgba(82,183,136,0.22) 0%, rgba(183,228,199,0.24) 42%, transparent 72%), linear-gradient(135deg, #ffffff 0%, #eff8f1 52%, #dff2e4 100%)',
              }}
            />
            <img
              ref={bloomImg}
              src={BLOOM}
              alt=""
              aria-hidden="true"
              draggable={false}
              onLoad={() => {
                bloomLoaded.current = true;
              }}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover select-none opacity-[0.12] mix-blend-multiply"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle calc(var(--r, 0px) * 1.1) at var(--sx,50%) var(--sy,44%), rgba(82,183,136,0.16) 0%, rgba(255,255,255,0) 70%)',
              }}
            />
          </>
        ) : (
          <>
            {/* Charred Branch Base */}
            <img
              src={CHARRED}
              alt=""
              aria-hidden="true"
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover select-none"
            />

            {/* Blooming Branch Revealed Through Spotlight Beam */}
            <img
              ref={bloomImg}
              src={BLOOM}
              alt=""
              aria-hidden="true"
              draggable={false}
              onLoad={() => {
                bloomLoaded.current = true;
              }}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover select-none"
              style={{ maskImage: BEAM, WebkitMaskImage: BEAM }}
            />

            {/* Subtle Lamp Cone Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle calc(var(--r, 0px) * 1.15) at var(--sx,50%) var(--sy,44%), rgba(238,240,222,0.09) 0%, rgba(238,240,222,0.035) 45%, rgba(0,0,0,0) 72%)',
              }}
            />

            {/* Edge Vignette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(120% 90% at 55% 40%, rgba(7,8,10,0) 0%, rgba(7,8,10,0.48) 64%, rgba(7,8,10,0.88) 100%)',
              }}
            />

            {/* Bottom Ground for Readable Text */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 max-md:hidden"
              style={{
                background:
                  'linear-gradient(to top, rgba(7,8,10,0.94) 0%, rgba(7,8,10,0.74) 16%, rgba(7,8,10,0.28) 35%, rgba(7,8,10,0) 50%)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 md:hidden"
              style={{
                background:
                  'linear-gradient(to top, rgba(7,8,10,0.95) 0%, rgba(7,8,10,0.86) 36%, rgba(7,8,10,0.55) 52%, rgba(7,8,10,0.2) 66%, rgba(7,8,10,0) 78%)',
              }}
            />
          </>
        )}

        {/* Content Layer */}
        <div className="spotlight-layout relative z-20 mx-auto flex min-h-[100svh] w-full max-w-[1400px] flex-col justify-between px-6 pt-28 pb-12 md:px-14 md:pt-32 md:pb-16">
          {/* Top Zone: Availability Badge + Editorial Headline */}
          <div className="spotlight-heading">
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EASE }}
              className={`mb-6 inline-flex items-center gap-3 rounded-full px-3.5 py-1.5 backdrop-blur-md ${
                light
                  ? 'border border-[#40916C]/25 bg-white/85 shadow-sm'
                  : 'border border-white/15 bg-black/35'
              }`}
            >
              {photo && (
                <img
                  src={photo}
                  alt="Aarthi Karthikeyan"
                  className={`h-7 w-7 rounded-full object-cover object-top ring-1 ${
                    light ? 'ring-[#2D6A4F]/40' : 'ring-[#eaeddd]/50'
                  }`}
                />
              )}
              <span className={`h-1.5 w-1.5 rounded-full animate-pulse ${light ? 'bg-[#2D6A4F]' : 'bg-emerald-400'}`} />
              <span className={`font-mono text-[11px] tracking-[0.14em] uppercase ${light ? 'text-[#1B4332] font-semibold' : 'text-[#eaeddd]/90'}`}>
                Available · 4 Years 3 Months Exp
              </span>
            </motion.div>

            <h1
              className={`m-0 max-w-[16ch] font-display text-[clamp(2.6rem,6.4vw,5.4rem)] leading-[0.95] font-semibold tracking-[-0.035em] ${
                light ? 'text-[#12261C]' : 'text-white'
              }`}
              style={light ? undefined : { maskImage: HEADLINE_FADE, WebkitMaskImage: HEADLINE_FADE }}
            >
              {lines.map((line, z) => (
                <span key={z} className="block">
                  {line.map((word, w) => (
                    <span
                      key={`${z}-${w}`}
                      className={`inline-block overflow-hidden pb-[0.08em] ${w < line.length - 1 ? 'mr-[0.24em]' : ''}`}
                    >
                      <motion.span
                        className="inline-block"
                        initial={reduced ? false : { y: '105%' }}
                        animate={{ y: '0%' }}
                        transition={
                          reduced
                            ? { duration: 0 }
                            : {
                                duration: 0.95,
                                ease: EASE,
                                delay: 0.2 + (z * 3 + w) * 0.06,
                              }
                        }
                      >
                        {word}
                      </motion.span>
                    </span>
                  ))}
                </span>
              ))}
            </h1>
          </div>

          {/* Bottom Zone: Role, Summary, Stone Flower Button & Featured MERN Preview */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div className="flex flex-col gap-6">
              <div>
                <motion.p
                  {...entrance(0.42, { x: -40 })}
                  className={`mb-2 font-mono text-xs sm:text-[13px] tracking-[0.08em] ${
                    light ? 'text-[#2D6A4F] font-semibold' : 'text-[#eaeddd]/90'
                  }`}
                >
                  {subtitle}
                </motion.p>
                <motion.p
                  {...entrance(0.5, { x: -60 })}
                  className={`relative z-10 m-0 max-w-[52ch] text-[14.5px] sm:text-[15.5px] leading-relaxed ${
                    light ? 'text-[#3D5749]' : 'text-white/75'
                  }`}
                >
                  {description}
                </motion.p>
              </div>

              <motion.div
                {...entrance(0.62, { y: 34 })}
                className="spotlight-action flex flex-wrap items-center gap-6"
              >
                {/* Signature Round Pale-Stone Button with Flower Petal Burst */}
                <span className="relative inline-flex">
                  <span
                    ref={field}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-0 overflow-visible"
                  />
                  <a
                    ref={cta}
                    data-slot="spotlight-cta"
                    href={ctaHref}
                    onPointerEnter={bloom}
                    onPointerLeave={stopTrickle}
                    onFocus={(e) => {
                      if (e.currentTarget.matches(':focus-visible')) release(BURST);
                    }}
                    className="brd-cta relative z-10 flex size-[122px] flex-col items-center justify-center text-center font-display text-[14px] leading-[1.15] font-semibold tracking-[-0.01em] text-[#15160f] no-underline md:size-[140px] md:text-[15px]"
                  >
                    <span aria-hidden="true" className="brd-stone">
                      <span className="brd-grain" />
                    </span>
                    <span className="block">{ctaLine1}</span>
                    <span className="block">{ctaLine2}</span>
                  </a>
                </span>

                {/* Clean Recruiter Action Pills */}
                <div className="flex flex-wrap items-center gap-3">
                  {resumeUrl && (
                    <a
                      href={resumeUrl}
                      download={resumeFileName}
                      className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold backdrop-blur-md transition-colors ${
                        light
                          ? 'border border-[#2D6A4F] bg-[#2D6A4F] text-white hover:bg-[#1B4332]'
                          : 'border border-[#eaeddd]/30 bg-white/10 text-white hover:border-[#eaeddd]/70 hover:bg-white/20'
                      }`}
                    >
                      <Download className="h-4 w-4" />
                      <span>Download Resume</span>
                    </a>
                  )}
                  <a
                    href="#contact"
                    className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold backdrop-blur-md transition-colors ${
                      light
                        ? 'border border-[#40916C]/35 bg-white/85 text-[#12261C] hover:border-[#2D6A4F] hover:bg-[#E2F2E6]'
                        : 'border border-white/20 bg-black/35 text-[#eaeddd] hover:border-white/50 hover:text-white'
                    }`}
                  >
                    <span>Contact Me</span>
                  </a>
                  <div className="flex items-center gap-2">
                    {github && (
                      <a
                        href={github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        className={`flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-md transition-colors ${
                          light
                            ? 'border border-[#40916C]/30 bg-white/85 text-[#1B4332] hover:border-[#2D6A4F] hover:bg-[#E2F2E6]'
                            : 'border border-white/15 bg-black/35 text-[#eaeddd]/85 hover:border-[#eaeddd]/60 hover:text-white'
                        }`}
                      >
                        <Github className="h-4 w-4" />
                      </a>
                    )}
                    {email && (
                      <a
                        href={`mailto:${email}`}
                        aria-label="Email"
                        className={`flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-md transition-colors ${
                          light
                            ? 'border border-[#40916C]/30 bg-white/85 text-[#1B4332] hover:border-[#2D6A4F] hover:bg-[#E2F2E6]'
                            : 'border border-white/15 bg-black/35 text-[#eaeddd]/85 hover:border-[#eaeddd]/60 hover:text-white'
                        }`}
                      >
                        <Mail className="h-4 w-4" />
                      </a>
                    )}
                    {linkedin && (
                      <a
                        href={linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className={`flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-md transition-colors ${
                          light
                            ? 'border border-[#40916C]/30 bg-white/85 text-[#1B4332] hover:border-[#2D6A4F] hover:bg-[#E2F2E6]'
                            : 'border border-white/15 bg-black/35 text-[#eaeddd]/85 hover:border-[#eaeddd]/60 hover:text-white'
                        }`}
                      >
                        <Linkedin className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* All-Projects Live 3D Screenshot Showcase in Hero Banner */}
            {activeHeroProj && heroScreens.length > 0 && (
              <motion.div
                {...entrance(0.68, { y: 26 })}
                className={`w-full max-w-[420px] rounded-2xl p-4 backdrop-blur-xl shadow-2xl lg:mb-1 ${
                  light
                    ? 'border border-[#40916C]/25 bg-white/92 shadow-[0_24px_60px_-15px_rgba(45,106,79,0.2)]'
                    : 'border border-[#eaeddd]/20 bg-[#0b0e0c]/85'
                }`}
              >
                {/* Project Switcher Pills for ALL Projects */}
                <div className="mb-2.5 flex flex-wrap items-center gap-1">
                  {heroProjects.map((proj, idx) => (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => setHeroProjIdx(idx)}
                      className={`rounded-full px-2 py-0.5 font-mono text-[9px] font-semibold transition-all ${
                        idx === heroProjIdx
                          ? light
                            ? 'bg-[#2D6A4F] text-white shadow-sm'
                            : 'bg-[#8fb379] text-[#07080a]'
                          : light
                          ? 'bg-[#E2F2E6] text-[#1B4332] hover:bg-[#CBE7D3]'
                          : 'bg-white/10 text-[#eaeddd]/75 hover:bg-white/20'
                      }`}
                    >
                      {proj.title.split('–')[0].trim().split(' ').slice(0, 2).join(' ')}
                    </button>
                  ))}
                </div>

                <div className="mb-2 flex items-center justify-between gap-2">
                  <div
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] ${
                      light
                        ? 'border border-[#40916C]/25 bg-[#E2F2E6] text-[#1B4332] font-semibold'
                        : 'border border-[#8fb379]/40 bg-[#8fb379]/15 text-[#cde2be]'
                    }`}
                  >
                    <Layers className="h-3 w-3" />
                    <span>{activeHeroProj.id === 'whatsapp-automation' ? 'MERN Stack · Featured' : activeHeroProj.stack.slice(0, 2).join(' · ')}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setHeroProjIdx((p) => (p - 1 + heroProjects.length) % heroProjects.length)}
                      aria-label="Previous project"
                      className={`rounded-full p-1 transition-colors ${
                        light ? 'text-[#1B4332] hover:bg-[#E2F2E6]' : 'text-[#eaeddd]/75 hover:bg-white/10'
                      }`}
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                    </button>
                    <span className={`font-mono text-[10px] ${light ? 'text-[#4A6356]' : 'text-[#eaeddd]/65'}`}>
                      {heroScreenIdx + 1}/{heroScreens.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => setHeroProjIdx((p) => (p + 1) % heroProjects.length)}
                      aria-label="Next project"
                      className={`rounded-full p-1 transition-colors ${
                        light ? 'text-[#1B4332] hover:bg-[#E2F2E6]' : 'text-[#eaeddd]/75 hover:bg-white/10'
                      }`}
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onPreviewProject?.(activeHeroProj)}
                  className={`group relative block w-full overflow-hidden rounded-xl aspect-[16/10] text-left ${
                    light ? 'border border-[#40916C]/20 bg-[#F4FAF5]' : 'border border-white/10 bg-black/60'
                  }`}
                  aria-label={`Preview ${activeHeroProj.title} screenshots`}
                >
                  <img
                    src={heroScreens[heroScreenIdx].src}
                    alt={`${activeHeroProj.title} - ${heroScreens[heroScreenIdx].label}`}
                    className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${
                      activeHeroProj.device === 'phone' ? 'object-contain py-1' : 'object-cover object-top'
                    }`}
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/85 via-black/45 to-transparent px-3 py-2">
                    <span className="font-mono text-[10px] text-white">
                      {heroScreens[heroScreenIdx].label}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#8fb379]">
                      Inspect 3D <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </div>
                </button>

                <div className="mt-2.5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className={`truncate font-display text-sm font-bold ${light ? 'text-[#12261C]' : 'text-white'}`}>
                      {activeHeroProj.title}
                    </p>
                    <p className={`truncate font-mono text-[10px] ${light ? 'text-[#4A6356]' : 'text-[#eaeddd]/65'}`}>
                      {activeHeroProj.stack.slice(0, 4).join(' · ')}
                    </p>
                  </div>
                  <a
                    href="#projects"
                    className={`shrink-0 rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold transition-colors ${
                      light
                        ? 'border border-[#40916C]/30 bg-[#E2F2E6] text-[#1B4332] hover:bg-[#2D6A4F] hover:text-white'
                        : 'border border-[#eaeddd]/25 bg-[#eaeddd]/10 text-[#eaeddd] hover:border-[#eaeddd]/60 hover:bg-[#eaeddd]/20'
                    }`}
                  >
                    Detailed View
                  </a>
                </div>

                <div className="mt-2 flex items-center gap-1.5">
                  {heroScreens.map((scr, idx) => (
                    <button
                      key={scr.src}
                      type="button"
                      onClick={() => setHeroScreenIdx(idx)}
                      aria-label={`Show ${scr.label}`}
                      className={`h-1.5 flex-1 rounded-full transition-all ${
                        idx === heroScreenIdx
                          ? light ? 'bg-[#2D6A4F]' : 'bg-[#8fb379]'
                          : light ? 'bg-[#D2E8D8] hover:bg-[#52B788]' : 'bg-white/15 hover:bg-white/35'
                      }`}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Subtle Editorial Scroll Cue */}
        <motion.a
          href="#about"
          aria-label="Scroll to About"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 0.72 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="hidden md:flex absolute bottom-8 right-14 z-20 flex-col items-center gap-2 text-[#eaeddd]/75 hover:text-white transition-colors"
        >
          <span className="font-mono text-[9px] uppercase tracking-[0.26em]">Scroll</span>
          <span className="h-8 w-px bg-gradient-to-b from-[#eaeddd]/70 to-transparent" />
        </motion.a>
      </div>
    </section>
  );
}

export default SpotlightRevealHero;
