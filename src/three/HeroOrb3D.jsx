import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sparkles, Environment } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Premium hero 3D scene:
 * - Central animated metallic orb (purple / electric blue / cyan lighting)
 * - Studio environment map for realistic reflections
 * - Orbiting metallic rings + satellite spheres
 * - Floating geometry (icosahedron, octahedron, torus knot, dodecahedron)
 * - Mouse-follow parallax + continuous subtle motion
 * - Reduced-motion support (static pose, no per-frame animation)
 */
function OrbScene({ mouseRef, isMobile, reducedMotion }) {
  const groupRef = useRef();
  const orbRef = useRef();
  const ringA = useRef();
  const ringB = useRef();
  const coreRef = useRef();
  const satA = useRef();
  const satB = useRef();

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();

    if (reducedMotion) {
      groupRef.current.rotation.set(-0.1, 0.25, 0);
      return;
    }

    const mx = mouseRef?.current?.x || 0;
    const my = mouseRef?.current?.y || 0;

    // Smooth mouse-follow parallax
    groupRef.current.rotation.y += (mx * 0.38 - groupRef.current.rotation.y) * 0.05;
    groupRef.current.rotation.x += (-my * 0.24 - groupRef.current.rotation.x) * 0.05;
    groupRef.current.position.y = Math.sin(t * 0.9) * 0.12;

    if (orbRef.current) {
      orbRef.current.rotation.y = t * 0.18;
    }
    if (ringA.current) {
      ringA.current.rotation.z = t * 0.35;
      ringA.current.rotation.x = 1.2 + Math.sin(t * 0.4) * 0.18;
    }
    if (ringB.current) {
      ringB.current.rotation.z = -t * 0.22;
      ringB.current.rotation.y = 0.5 + Math.cos(t * 0.3) * 0.2;
    }
    if (coreRef.current) {
      const pulse = 0.55 + Math.sin(t * 1.6) * 0.08;
      coreRef.current.scale.setScalar(pulse);
    }
    if (satA.current) {
      satA.current.position.set(Math.cos(t * 0.5) * 2.05, Math.sin(t * 0.7) * 0.5, Math.sin(t * 0.5) * 2.05);
    }
    if (satB.current) {
      satB.current.position.set(Math.cos(t * 0.36 + Math.PI) * 2.55, Math.sin(t * 0.55 + 1) * 0.7, Math.sin(t * 0.36 + Math.PI) * 2.55);
    }
  });

  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 6, 6]} intensity={1.0} color="#cfd8ff" />
      {/* Purple key light */}
      <pointLight position={[-4, 3, 4]} intensity={2.6} color="#7657FF" />
      {/* Electric blue fill */}
      <pointLight position={[4.5, -1.5, 3.5]} intensity={2.2} color="#3b82f6" />
      {/* Cyan rim */}
      <pointLight position={[0, -4, 2]} intensity={1.8} color="#00D5FF" />
      {/* Back rim for depth */}
      <spotLight position={[0, 6, -6]} intensity={1.4} color="#00D5FF" angle={0.6} penumbra={1} />

      {/* Studio reflections */}
      <Environment preset="city" background={false} environmentIntensity={0.55} />

      <group ref={groupRef}>
        {/* Central metallic distorted orb */}
        <mesh ref={orbRef}>
          <sphereGeometry args={[1.35, isMobile ? 48 : 96, isMobile ? 48 : 96]} />
          <MeshDistortMaterial
            color="#1b1440"
            metalness={0.94}
            roughness={0.16}
            distort={0.32}
            speed={reducedMotion ? 0 : 1.6}
            emissive="#7657FF"
            emissiveIntensity={0.14}
            envMapIntensity={1.2}
          />
        </mesh>

        {/* Inner glowing core visible through distortions */}
        <mesh ref={coreRef}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshBasicMaterial color="#00D5FF" transparent opacity={0.16} />
        </mesh>

        {/* Metallic orbit rings */}
        <mesh ref={ringA} rotation={[1.2, 0.2, 0]}>
          <torusGeometry args={[2.05, 0.035, 16, 96]} />
          <meshStandardMaterial color="#7657FF" metalness={0.9} roughness={0.2} emissive="#7657FF" emissiveIntensity={0.5} envMapIntensity={1.1} />
        </mesh>
        <mesh ref={ringB} rotation={[0.4, 0.5, 0]}>
          <torusGeometry args={[2.55, 0.02, 12, 96]} />
          <meshStandardMaterial color="#00D5FF" metalness={0.85} roughness={0.25} emissive="#00D5FF" emissiveIntensity={0.45} envMapIntensity={1.1} />
        </mesh>

        {/* Satellite spheres travelling the rings */}
        <mesh ref={satA}>
          <sphereGeometry args={[0.11, 20, 20]} />
          <meshStandardMaterial color="#00D5FF" metalness={0.85} roughness={0.15} emissive="#00D5FF" emissiveIntensity={0.9} />
        </mesh>
        <mesh ref={satB}>
          <sphereGeometry args={[0.09, 20, 20]} />
          <meshStandardMaterial color="#7657FF" metalness={0.85} roughness={0.15} emissive="#7657FF" emissiveIntensity={0.9} />
        </mesh>

        {/* Floating geometry */}
        <Float speed={1.4} rotationIntensity={0.8} floatIntensity={1.1}>
          <mesh position={[-2.6, 1.4, 0.6]}>
            <icosahedronGeometry args={[0.42, 0]} />
            <meshStandardMaterial color="#7657FF" wireframe transparent opacity={0.55} />
          </mesh>
        </Float>
        <Float speed={1.1} rotationIntensity={0.9} floatIntensity={0.9}>
          <mesh position={[2.7, 1.7, 0.4]}>
            <octahedronGeometry args={[0.36, 0]} />
            <meshStandardMaterial color="#00D5FF" metalness={0.7} roughness={0.2} emissive="#00D5FF" emissiveIntensity={0.35} envMapIntensity={1.2} />
          </mesh>
        </Float>
        <Float speed={1.7} rotationIntensity={0.7} floatIntensity={1}>
          <mesh position={[-2.4, -1.6, 0.9]}>
            <torusKnotGeometry args={[0.24, 0.07, 64, 10]} />
            <meshStandardMaterial color="#8ab6ff" metalness={0.8} roughness={0.15} emissive="#3b82f6" emissiveIntensity={0.3} envMapIntensity={1.2} />
          </mesh>
        </Float>
        <Float speed={1.2} rotationIntensity={0.6} floatIntensity={0.8}>
          <mesh position={[2.5, -1.8, 0.8]}>
            <dodecahedronGeometry args={[0.3, 0]} />
            <meshStandardMaterial color="#7657FF" metalness={0.75} roughness={0.25} envMapIntensity={1.1} />
          </mesh>
        </Float>
      </group>

      <Sparkles
        count={isMobile ? 30 : 90}
        scale={[7, 6, 3]}
        size={2.4}
        speed={reducedMotion ? 0 : 0.35}
        color="#00D5FF"
        opacity={0.6}
      />
    </>
  );
}

export default function HeroOrb3D({ mouseRef, isMobile }) {
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <div className="relative w-full h-[340px] sm:h-[460px] lg:h-[560px]">
      {/* Soft glow behind the canvas */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-3/4 h-3/4 rounded-full bg-[#7657FF]/15 blur-3xl" />
      </div>
      <Canvas
        dpr={isMobile ? [1, 1.4] : [1, 2]}
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        frameloop={reducedMotion ? 'demand' : 'always'}
      >
        <OrbScene mouseRef={mouseRef} isMobile={isMobile} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
