import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Sparkles, Stars, useTexture } from '@react-three/drei';
import * as THREE from 'three';

function ProfileFrame3D({ scrollRef }) {
  const groupRef = useRef();
  const texture = useTexture('/assets/images/aarthi-karthikeyan.jpg');

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    const p = scrollRef.current;
    // Visible prominently in Hero (0) and About (0.16)
    const visibility = Math.max(0, 1 - Math.abs(p - 0.06) * 4.5);
    groupRef.current.scale.setScalar(0.75 + visibility * 0.35);
    groupRef.current.rotation.y = Math.sin(t * 0.6) * 0.16 - 0.15;
    groupRef.current.position.y = Math.sin(t * 1.1) * 0.18;
  });

  return (
    <group ref={groupRef} position={[3.2, 0.2, 7.5]}>
      {/* Outer Glowing Violet Frame */}
      <mesh>
        <boxGeometry args={[2.5, 3.1, 0.12]} />
        <meshStandardMaterial
          color="#130c29"
          metalness={0.85}
          roughness={0.2}
          emissive="#4c1d95"
          emissiveIntensity={0.45}
        />
      </mesh>
      {/* Cyan Accent Rim */}
      <mesh position={[0, 0, -0.02]}>
        <boxGeometry args={[2.62, 3.22, 0.06]} />
        <meshBasicMaterial color="#00f0ff" wireframe transparent opacity={0.45} />
      </mesh>
      {/* Profile Photo Plane */}
      <mesh position={[0, 0, 0.07]}>
        <planeGeometry args={[2.25, 2.85]} />
        <meshBasicMaterial map={texture} />
      </mesh>
    </group>
  );
}

function FloatingCodeScreens() {
  const screenMat = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 320;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#070816';
    ctx.fillRect(0, 0, 512, 320);
    ctx.strokeStyle = '#00f0ff';
    ctx.lineWidth = 3;
    ctx.strokeRect(8, 8, 496, 304);
    ctx.fillStyle = '#00f0ff';
    ctx.font = 'bold 20px monospace';
    ctx.fillText('class AarthiUniverse extends StatelessWidget {', 26, 56);
    ctx.fillStyle = '#a78bfa';
    ctx.fillText('  final stack = ["Flutter", "React", "Django"];', 26, 98);
    ctx.fillText('  final db = "Neon PostgreSQL";', 26, 136);
    ctx.fillStyle = '#38bdf8';
    ctx.fillText('  Widget build(ctx) => Cinematic3DWorld();', 26, 184);
    ctx.fillStyle = '#00f0ff';
    ctx.fillText('}', 26, 226);
    const tex = new THREE.CanvasTexture(c);
    return tex;
  }, []);

  return (
    <Float speed={1.5} rotationIntensity={0.35} floatIntensity={0.6}>
      <mesh position={[-3.8, -0.8, 4.5]} rotation={[0.08, 0.42, -0.04]}>
        <planeGeometry args={[3.0, 1.9]} />
        <meshBasicMaterial map={screenMat} transparent opacity={0.82} side={THREE.DoubleSide} />
      </mesh>
    </Float>
  );
}

function CameraRig({ scrollRef, mouseRef }) {
  const { camera } = useThree();

  const spline = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.2, 13.5),   // Home
        new THREE.Vector3(-1.5, 0.6, 4.5), // About
        new THREE.Vector3(2.0, -0.5, -6),  // Skills
        new THREE.Vector3(-2.0, 0.4, -17), // Experience
        new THREE.Vector3(1.2, 0.0, -28),  // Projects
        new THREE.Vector3(-1.0, 0.5, -38), // Education
        new THREE.Vector3(0, 0.0, -48),    // Contact
      ]),
    []
  );

  useFrame(() => {
    const p = THREE.MathUtils.clamp(scrollRef.current, 0, 0.995);
    const targetPos = spline.getPointAt(p);
    const lookTarget = spline.getPointAt(Math.min(0.999, p + 0.04));

    camera.position.x += (targetPos.x + mouseRef.current.x * 0.9 - camera.position.x) * 0.06;
    camera.position.y += (targetPos.y + mouseRef.current.y * 0.55 - camera.position.y) * 0.06;
    camera.position.z += (targetPos.z - camera.position.z) * 0.08;
    camera.lookAt(lookTarget.x, lookTarget.y, lookTarget.z - 6);
  });

  return null;
}

function GeometricUniverse({ isMobile }) {
  const torusRef = useRef();
  const orbRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (torusRef.current) {
      torusRef.current.rotation.x = t * 0.22;
      torusRef.current.rotation.y = t * 0.3;
    }
    if (orbRef.current) {
      orbRef.current.rotation.y = t * 0.35;
      const s = 1 + Math.sin(t * 2.2) * 0.06;
      orbRef.current.scale.setScalar(s);
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <pointLight position={[6, 6, 12]} intensity={2.2} color="#00f0ff" />
      <pointLight position={[-6, -4, -10]} intensity={2.5} color="#8b5cf6" />
      <pointLight position={[0, 4, -42]} intensity={2.6} color="#38bdf8" />

      <Stars radius={60} depth={50} count={isMobile ? 900 : 2400} factor={3.2} saturation={0.4} fade speed={0.8} />
      <Sparkles count={isMobile ? 60 : 160} scale={[24, 14, 70]} position={[0, 0, -20]} size={2.2} speed={0.4} color="#00f0ff" />

      {/* Floating Glass Structures */}
      <Float speed={1.4} rotationIntensity={0.6} floatIntensity={0.9}>
        <mesh position={[-3.5, 2.2, 2.0]}>
          <icosahedronGeometry args={[1.1, 0]} />
          <meshPhysicalMaterial color="#8b5cf6" roughness={0.1} metalness={0.2} transmission={0.65} thickness={0.8} transparent opacity={0.85} />
        </mesh>
      </Float>

      <Float speed={1.2} rotationIntensity={0.5} floatIntensity={0.8}>
        <mesh ref={torusRef} position={[3.2, -1.6, -8]}>
          <torusKnotGeometry args={[1.1, 0.26, 96, 16]} />
          <meshBasicMaterial color="#00f0ff" wireframe transparent opacity={0.28} />
        </mesh>
      </Float>

      <Float speed={1.6} rotationIntensity={0.4} floatIntensity={0.7}>
        <mesh position={[-3.8, 1.4, -22]}>
          <octahedronGeometry args={[1.5, 0]} />
          <meshStandardMaterial color="#38bdf8" wireframe transparent opacity={0.35} />
        </mesh>
      </Float>

      {/* Contact Singularity Orb */}
      <group ref={orbRef} position={[0, 0, -56]}>
        <mesh>
          <icosahedronGeometry args={[2.2, 2]} />
          <meshBasicMaterial color="#00f0ff" wireframe transparent opacity={0.55} />
        </mesh>
        <mesh>
          <sphereGeometry args={[1.35, 32, 32]} />
          <meshStandardMaterial color="#7c3aed" emissive="#4c1d95" emissiveIntensity={1.2} roughness={0.15} metalness={0.8} />
        </mesh>
      </group>
    </>
  );
}

export default function UniverseScene({ scrollRef, mouseRef, isMobile }) {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        dpr={isMobile ? [1, 1.3] : [1, 1.8]}
        camera={{ position: [0, 0.2, 13.5], fov: 55 }}
        gl={{ antialias: !isMobile, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#030308']} />
        <fogExp2 attach="fog" args={['#030308', 0.022]} />
        <CameraRig scrollRef={scrollRef} mouseRef={mouseRef} />
        <GeometricUniverse isMobile={isMobile} />
        {!isMobile && <ProfileFrame3D scrollRef={scrollRef} />}
        {!isMobile && <FloatingCodeScreens />}
      </Canvas>
    </div>
  );
}
