import React, { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Layers, Smartphone, Code2, Palette } from 'lucide-react';

const BROWSER_SCREENS = [
  { label: 'WhatsApp Automation · Landing', src: '/assets/images/whatsapp-automation/01-landing.png' },
  { label: 'WhatsApp Automation · Sign In', src: '/assets/images/whatsapp-automation/02-login.png' },
  { label: 'WhatsApp Automation · Register', src: '/assets/images/whatsapp-automation/03-register.png' },
  { label: 'Inventory Management · React.js', src: '/assets/images/projects/inventory-mgmt.jpg' },
];

const MOBILE_SCREENS = [
  { label: 'HRMS Mobile App', src: '/projects/hrms/screen-05.jpg' },
  { label: 'Athirai Mobile App', src: '/projects/athirai/home.png' },
  { label: 'Supermarket App', src: '/projects/agaram/home1.png' },
  { label: 'Track and Trace', src: '/assets/images/projects/track-and-trace.jpg' },
];

function AbstractGeometry({ pointer }) {
  const icoRef = useRef(null);
  const torusRef = useRef(null);

  useFrame((_, delta) => {
    if (icoRef.current) {
      icoRef.current.rotation.y += delta * 0.28;
      icoRef.current.rotation.x += (pointer.current.y * 0.35 - icoRef.current.rotation.x) * 0.05;
    }
    if (torusRef.current) {
      torusRef.current.rotation.x += delta * 0.22;
      torusRef.current.rotation.z += delta * 0.16;
    }
  });

  return (
    <group>
      <Float speed={1.8} rotationIntensity={0.35} floatIntensity={0.65}>
        <mesh ref={icoRef} position={[-1.4, 0.9, -0.8]}>
          <icosahedronGeometry args={[1.05, 0]} />
          <meshStandardMaterial color="#2563EB" wireframe transparent opacity={0.42} />
        </mesh>
      </Float>

      <Float speed={2.1} rotationIntensity={0.5} floatIntensity={0.8}>
        <mesh ref={torusRef} position={[1.55, -0.85, -1.1]}>
          <torusKnotGeometry args={[0.55, 0.16, 96, 16]} />
          <meshStandardMaterial color="#7C3AED" roughness={0.25} metalness={0.65} transparent opacity={0.35} />
        </mesh>
      </Float>

      <Float speed={2.4} floatIntensity={0.9}>
        <mesh position={[1.65, 1.35, -1.4]}>
          <sphereGeometry args={[0.28, 32, 32]} />
          <meshStandardMaterial color="#06B6D4" roughness={0.2} metalness={0.5} transparent opacity={0.55} />
        </mesh>
      </Float>

      <Float speed={1.6} floatIntensity={0.7}>
        <mesh position={[-1.7, -1.15, -1.3]}>
          <octahedronGeometry args={[0.32, 0]} />
          <meshStandardMaterial color="#2563EB" roughness={0.25} metalness={0.5} transparent opacity={0.45} />
        </mesh>
      </Float>
    </group>
  );
}

/**
 * Floating Interactive 3D Digital Workspace:
 * Three.js geometric canvas + floating Browser Window + floating Mobile Device Mockup.
 */
export default function Hero3DWorkspace() {
  const reduceMotion = useReducedMotion();
  const pointer = useRef({ x: 0, y: 0 });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [screenIdx, setScreenIdx] = useState(0);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const id = setInterval(() => {
      setScreenIdx((i) => i + 1);
    }, 3200);
    return () => clearInterval(id);
  }, [reduceMotion]);

  const handleMove = (e) => {
    if (reduceMotion || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointer.current = { x: nx, y: ny };
    setTilt({ rx: -ny * 10, ry: nx * 12 });
  };

  const activeBrowser = BROWSER_SCREENS[screenIdx % BROWSER_SCREENS.length];
  const activeMobile = MOBILE_SCREENS[screenIdx % MOBILE_SCREENS.length];

  return (
    <div
      onPointerMove={handleMove}
      onPointerLeave={() => {
        pointer.current = { x: 0, y: 0 };
        setTilt({ rx: 0, ry: 0 });
      }}
      className="relative w-full min-h-[420px] sm:min-h-[490px] flex items-center justify-center"
      style={{ perspective: '1400px' }}
    >
      {/* Subtle Electric Blue / Violet / Cyan Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full opacity-70 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 35% 35%, rgba(37, 99, 235, 0.14), transparent 55%), radial-gradient(circle at 72% 65%, rgba(124, 58, 237, 0.14), transparent 55%), radial-gradient(circle at 50% 80%, rgba(6, 182, 212, 0.12), transparent 50%)',
        }}
      />

      {/* Three.js 3D Geometric Layer */}
      {!reduceMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
          <Canvas camera={{ position: [0, 0, 5.5], fov: 42 }} dpr={[1, 1.5]}>
            <ambientLight intensity={1.1} />
            <directionalLight position={[4, 6, 5]} intensity={1.4} color="#ffffff" />
            <pointLight position={[-4, -3, 3]} intensity={0.9} color="#06B6D4" />
            <Suspense fallback={null}>
              <AbstractGeometry pointer={pointer} />
            </Suspense>
          </Canvas>
        </div>
      )}

      {/* Floating 3D Parallax Workspace Group */}
      <motion.div
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
        transition={{ type: 'spring', stiffness: 140, damping: 20 }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative z-10 w-full max-w-[540px] flex items-center justify-center py-6"
      >
        {/* Floating Browser Window (MERN / Web) */}
        <motion.div
          animate={reduceMotion ? undefined : { y: [-6, 6, -6] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-[86%] sm:w-[82%] rounded-2xl bg-white/95 border border-slate-200/90 p-2.5 shadow-[0_32px_70px_-18px_rgba(15,23,42,0.22)] backdrop-blur-xl -translate-x-4 sm:-translate-x-7"
        >
          <div className="flex items-center justify-between gap-2 px-2 pb-2 border-b border-slate-100">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            </div>
            <span className="font-mono-code text-[10px] text-slate-500 truncate max-w-[210px]">
              {activeBrowser.label}
            </span>
            <span className="px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 font-mono-code text-[9px] font-semibold">
              MERN
            </span>
          </div>

          <div className="relative mt-2 w-full aspect-[16/10] rounded-xl overflow-hidden bg-slate-50 border border-slate-100">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeBrowser.src}
                src={activeBrowser.src}
                alt={activeBrowser.label}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="w-full h-full object-cover object-top"
              />
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Floating Mobile Device Mockup (Flutter / Android) */}
        <motion.div
          animate={reduceMotion ? undefined : { y: [8, -8, 8] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-0 sm:right-1 -bottom-2 sm:bottom-0 w-[33%] max-w-[162px] rounded-[26px] bg-slate-900 p-1.5 border border-slate-700/80 shadow-[0_28px_55px_-12px_rgba(37,99,235,0.28)]"
          style={{ transform: 'translateZ(40px)' }}
        >
          <div className="w-10 h-1 rounded-full bg-slate-700 mx-auto my-1" />
          <div className="relative w-full aspect-[9/19] rounded-[20px] overflow-hidden bg-white">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeMobile.src}
                src={activeMobile.src}
                alt={activeMobile.label}
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="w-full h-full object-cover object-top"
              />
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Floating Technology Symbol Pills */}
        <motion.div
          animate={reduceMotion ? undefined : { y: [-4, 5, -4] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/95 border border-slate-200 shadow-lg absolute -top-2 left-2 backdrop-blur-md"
        >
          <Smartphone className="w-3.5 h-3.5 text-blue-600" />
          <span className="text-xs font-bold text-slate-800">Flutter &amp; Dart</span>
        </motion.div>

        <motion.div
          animate={reduceMotion ? undefined : { y: [5, -5, 5] }}
          transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/95 border border-slate-200 shadow-lg absolute top-4 right-2 backdrop-blur-md"
        >
          <Layers className="w-3.5 h-3.5 text-violet-600" />
          <span className="text-xs font-bold text-slate-800">MERN Stack</span>
        </motion.div>

        <motion.div
          animate={reduceMotion ? undefined : { y: [-5, 4, -5] }}
          transition={{ duration: 5.0, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/95 border border-slate-200 shadow-lg absolute -bottom-3 left-6 backdrop-blur-md"
        >
          <Code2 className="w-3.5 h-3.5 text-cyan-600" />
          <span className="text-xs font-bold text-slate-800">React.js</span>
        </motion.div>

        <motion.div
          animate={reduceMotion ? undefined : { y: [4, -4, 4] }}
          transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/95 border border-slate-200 shadow-lg absolute -top-5 left-1/2 -translate-x-1/2 backdrop-blur-md"
        >
          <Palette className="w-3.5 h-3.5 text-violet-600" />
          <span className="text-xs font-bold text-slate-800">UI/UX &amp; Design</span>
        </motion.div>
      </motion.div>
    </div>
  );
}
