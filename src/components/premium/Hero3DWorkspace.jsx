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

function AuroraGlassScene({ pointer }) {
  const liquidRef = useRef(null);
  const sphereRef = useRef(null);
  const panelRef = useRef(null);

  useFrame((_, delta) => {
    if (liquidRef.current) {
      liquidRef.current.rotation.y += delta * 0.25;
      liquidRef.current.rotation.x += (pointer.current.y * 0.4 - liquidRef.current.rotation.x) * 0.05;
    }
    if (sphereRef.current) {
      sphereRef.current.rotation.y -= delta * 0.2;
    }
    if (panelRef.current) {
      panelRef.current.rotation.z += delta * 0.08;
    }
  });

  return (
    <group>
      {/* Iridescent 3D Glass Sphere */}
      <Float speed={2.2} rotationIntensity={0.4} floatIntensity={0.8}>
        <mesh ref={sphereRef} position={[-1.65, 1.05, -0.7]}>
          <sphereGeometry args={[0.72, 48, 48]} />
          <meshPhysicalMaterial
            color="#e9e7ff"
            roughness={0.08}
            metalness={0.05}
            transmission={0.78}
            thickness={1.2}
            ior={1.45}
            clearcoat={1}
            clearcoatRoughness={0.06}
            iridescence={1}
            iridescenceIOR={1.38}
          />
        </mesh>
      </Float>

      {/* 3D Liquid Gradient Torus Knot */}
      <Float speed={1.9} rotationIntensity={0.55} floatIntensity={0.75}>
        <mesh ref={liquidRef} position={[1.55, -0.85, -0.9]}>
          <torusKnotGeometry args={[0.56, 0.19, 128, 24]} />
          <meshPhysicalMaterial
            color="#A78BFA"
            roughness={0.14}
            metalness={0.25}
            clearcoat={1}
            iridescence={1}
            iridescenceIOR={1.45}
            transparent
            opacity={0.72}
          />
        </mesh>
      </Float>

      {/* Floating Transparent Glass Panel */}
      <Float speed={1.7} rotationIntensity={0.35} floatIntensity={0.65}>
        <mesh ref={panelRef} position={[1.7, 1.25, -1.25]} rotation={[0.35, -0.45, 0.2]}>
          <boxGeometry args={[1.15, 0.78, 0.06]} />
          <meshPhysicalMaterial
            color="#55DDE0"
            roughness={0.1}
            transmission={0.82}
            thickness={0.4}
            ior={1.4}
            iridescence={0.9}
            transparent
            opacity={0.55}
          />
        </mesh>
      </Float>

      {/* Small Coral-Tinted Iridescent Orb */}
      <Float speed={2.5} floatIntensity={0.95}>
        <mesh position={[-1.65, -1.15, -1.1]}>
          <sphereGeometry args={[0.34, 36, 36]} />
          <meshPhysicalMaterial
            color="#FF9B9B"
            roughness={0.12}
            metalness={0.15}
            clearcoat={1}
            iridescence={1}
            transparent
            opacity={0.7}
          />
        </mesh>
      </Float>
    </group>
  );
}

/**
 * Aurora Prism Interactive 3D Workspace:
 * Iridescent Three.js glass spheres, liquid gradient shapes, blurred aurora orbs,
 * and floating 3D laptop & smartphone mockups.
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
      className="relative w-full min-h-[430px] sm:min-h-[500px] flex items-center justify-center"
      style={{ perspective: '1400px' }}
    >
      {/* Blurred Aurora Gradient Orbs behind 3D Elements */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-4 left-4 w-64 h-64 rounded-full blur-3xl opacity-50 animate-aurora"
        style={{ background: 'radial-gradient(circle, rgba(167,139,250,0.45), transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-4 w-72 h-72 rounded-full blur-3xl opacity-50 animate-aurora"
        style={{ background: 'radial-gradient(circle, rgba(85,221,224,0.42), transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 rounded-full blur-3xl opacity-35"
        style={{ background: 'radial-gradient(circle, rgba(255,155,155,0.4), transparent 70%)' }}
      />

      {/* Three.js Iridescent Glass & Liquid Gradient Layer */}
      {!reduceMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
          <Canvas camera={{ position: [0, 0, 5.5], fov: 42 }} dpr={[1, 1.5]}>
            <ambientLight intensity={1.3} />
            <directionalLight position={[4, 6, 5]} intensity={1.6} color="#ffffff" />
            <pointLight position={[-4, 3, 4]} intensity={1.4} color="#A78BFA" />
            <pointLight position={[4, -3, 3]} intensity={1.3} color="#55DDE0" />
            <pointLight position={[0, -4, 2]} intensity={1.1} color="#FF9B9B" />
            <Suspense fallback={null}>
              <AuroraGlassScene pointer={pointer} />
            </Suspense>
          </Canvas>
        </div>
      )}

      {/* Floating 3D Parallax Laptop & Smartphone Mockups */}
      <motion.div
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
        transition={{ type: 'spring', stiffness: 140, damping: 20 }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative z-10 w-full max-w-[540px] flex items-center justify-center py-6"
      >
        {/* 3D Floating Iridescent Laptop/Browser Mockup */}
        <motion.div
          animate={reduceMotion ? undefined : { y: [-6, 6, -6] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          className="gradient-border-card w-[86%] sm:w-[82%] p-2.5 shadow-[0_32px_70px_-18px_rgba(104,117,245,0.26)] -translate-x-4 sm:-translate-x-7"
        >
          <div className="flex items-center justify-between gap-2 px-2 pb-2 border-b border-indigo-100/80">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF9B9B]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#A78BFA]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#55DDE0]" />
            </div>
            <span className="font-mono-code text-[10px] text-[#525870] truncate max-w-[210px]">
              {activeBrowser.label}
            </span>
            <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-[#6875F5]/15 to-[#55DDE0]/20 text-[#20243A] font-mono-code text-[9px] font-semibold">
              MERN
            </span>
          </div>

          <div className="relative mt-2 w-full aspect-[16/10] rounded-xl overflow-hidden bg-white border border-indigo-100/60">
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

        {/* 3D Floating Pearl-Glass Smartphone Mockup */}
        <motion.div
          animate={reduceMotion ? undefined : { y: [8, -8, 8] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
          className="gradient-border-card absolute right-0 sm:right-1 -bottom-2 sm:bottom-0 w-[33%] max-w-[162px] !rounded-[26px] p-1.5 shadow-[0_28px_60px_-14px_rgba(167,139,250,0.34)]"
          style={{ transform: 'translateZ(42px)' }}
        >
          <div className="w-10 h-1 rounded-full bg-gradient-to-r from-[#A78BFA] to-[#55DDE0] mx-auto my-1" />
          <div className="relative w-full aspect-[9/19] rounded-[20px] overflow-hidden bg-white border border-indigo-100/70">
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

        {/* Floating Holographic Technology Pills */}
        <motion.div
          animate={reduceMotion ? undefined : { y: [-4, 5, -4] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/90 border border-[#A78BFA]/35 shadow-lg absolute -top-2 left-2 backdrop-blur-md"
        >
          <Smartphone className="w-3.5 h-3.5 text-[#6875F5]" />
          <span className="text-xs font-bold text-[#20243A]">Flutter &amp; Dart</span>
        </motion.div>

        <motion.div
          animate={reduceMotion ? undefined : { y: [5, -5, 5] }}
          transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/90 border border-[#55DDE0]/45 shadow-lg absolute top-4 right-2 backdrop-blur-md"
        >
          <Layers className="w-3.5 h-3.5 text-[#A78BFA]" />
          <span className="text-xs font-bold text-[#20243A]">MERN Stack</span>
        </motion.div>

        <motion.div
          animate={reduceMotion ? undefined : { y: [-5, 4, -5] }}
          transition={{ duration: 5.0, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/90 border border-[#55DDE0]/45 shadow-lg absolute -bottom-3 left-6 backdrop-blur-md"
        >
          <Code2 className="w-3.5 h-3.5 text-[#55DDE0]" />
          <span className="text-xs font-bold text-[#20243A]">React.js</span>
        </motion.div>

        <motion.div
          animate={reduceMotion ? undefined : { y: [4, -4, 4] }}
          transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/90 border border-[#FF9B9B]/45 shadow-lg absolute -top-5 left-1/2 -translate-x-1/2 backdrop-blur-md"
        >
          <Palette className="w-3.5 h-3.5 text-[#FF9B9B]" />
          <span className="text-xs font-bold text-[#20243A]">UI/UX &amp; Design</span>
        </motion.div>
      </motion.div>
    </div>
  );
}
