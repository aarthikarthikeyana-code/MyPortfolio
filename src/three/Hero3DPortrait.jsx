import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html, Sparkles, useTexture } from '@react-three/drei';
import * as THREE from 'three';

function PortraitScene({ mouseRef, isMobile, isDark }) {
  const groupRef = useRef();
  const photoTexture = useTexture('/assets/images/aarthi-karthikeyan.jpg');
  photoTexture.colorSpace = THREE.SRGBColorSpace;

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    const mx = mouseRef?.current?.x || 0;
    const my = mouseRef?.current?.y || 0;

    groupRef.current.rotation.y += (mx * 0.24 - groupRef.current.rotation.y) * 0.06;
    groupRef.current.rotation.x += (-my * 0.14 - groupRef.current.rotation.x) * 0.06;
    groupRef.current.position.y = Math.sin(t * 1.2) * 0.1;
  });

  const techOrbs = [
    { label: 'React.js', pos: [-2.15, 1.25, 0.45], color: '#61DAFB', bg: '#EFF6FF' },
    { label: 'Flutter', pos: [2.15, 1.15, 0.35], color: '#7546E8', bg: '#F7F5FF' },
    { label: 'Dart', pos: [-2.05, -1.15, 0.55], color: '#0EA5E9', bg: '#F0F9FF' },
    { label: 'Django', pos: [2.1, -1.1, 0.45], color: '#10B981', bg: '#ECFDF5' },
  ];

  return (
    <>
      <ambientLight intensity={1.1} />
      <directionalLight position={[4, 5, 5]} intensity={1.5} color="#ffffff" />
      <pointLight position={[-3, 2, 4]} intensity={1.4} color="#A78BFA" />
      <pointLight position={[3, -2, 3]} intensity={1.2} color="#7546E8" />

      <Sparkles
        count={isMobile ? 24 : 55}
        scale={[5.8, 5.2, 2.5]}
        size={2.6}
        speed={0.35}
        color="#A78BFA"
      />

      <group ref={groupRef}>
        {/* Soft Lavender Halo Disc Behind Photo */}
        <mesh position={[0, 0, -0.18]}>
          <circleGeometry args={[1.92, 64]} />
          <meshBasicMaterial color={isDark ? '#1e163b' : '#EDE9FE'} transparent opacity={0.85} />
        </mesh>

        {/* Elegant 3D Royal Purple Circular Frame */}
        <mesh>
          <torusGeometry args={[1.64, 0.075, 24, 72]} />
          <meshStandardMaterial
            color="#7546E8"
            metalness={0.55}
            roughness={0.22}
            emissive="#7546E8"
            emissiveIntensity={0.22}
          />
        </mesh>

        {/* Outer Thin Light Purple Orbit Ring */}
        <mesh rotation={[0.25, 0.3, 0]}>
          <torusGeometry args={[1.95, 0.02, 16, 72]} />
          <meshStandardMaterial color="#A78BFA" metalness={0.4} roughness={0.3} />
        </mesh>

        {/* Actual Professional Photograph Circular Plane */}
        <mesh position={[0, 0, 0.02]}>
          <circleGeometry args={[1.58, 64]} />
          <meshBasicMaterial map={photoTexture} />
        </mesh>

        {/* Floating 3D Technology Icons (React, Flutter, Dart, Django) */}
        {techOrbs.map((orb, idx) => (
          <Float
            key={orb.label}
            speed={1.6 + idx * 0.25}
            rotationIntensity={0.3}
            floatIntensity={0.45}
            position={orb.pos}
          >
            <mesh>
              <sphereGeometry args={[0.16, 20, 20]} />
              <meshStandardMaterial
                color={orb.color}
                metalness={0.35}
                roughness={0.25}
                emissive={orb.color}
                emissiveIntensity={0.25}
              />
            </mesh>
            <Html center distanceFactor={6.5} position={[0, -0.32, 0]}>
              <div
                className="px-3 py-1 rounded-full text-[11px] font-semibold shadow-md border border-purple-200/80 whitespace-nowrap select-none pointer-events-none"
                style={{ backgroundColor: orb.bg, color: '#17152A' }}
              >
                {orb.label}
              </div>
            </Html>
          </Float>
        ))}
      </group>
    </>
  );
}

export default function Hero3DPortrait({ mouseRef, isMobile, isDark = false }) {
  return (
    <div className="w-full h-[360px] sm:h-[430px] lg:h-[470px] relative">
      <Canvas
        dpr={isMobile ? [1, 1.4] : [1, 2]}
        camera={{ position: [0, 0, 5.2], fov: 44 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <PortraitScene mouseRef={mouseRef} isMobile={isMobile} isDark={isDark} />
      </Canvas>
    </div>
  );
}
