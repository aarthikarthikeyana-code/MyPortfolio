import React, { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function createCleanPreviewTexture(project) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = project.device === 'laptop' ? 320 : 960;
  const ctx = c.getContext('2d');

  const isAgaram = project.id === 'agaram';
  const grad = ctx.createLinearGradient(0, 0, 0, c.height);
  if (isAgaram) {
    grad.addColorStop(0, '#022c22');
    grad.addColorStop(1, '#064e3b');
  } else {
    grad.addColorStop(0, '#F7F5FF');
    grad.addColorStop(1, '#FFFFFF');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, c.width, c.height);

  // Header
  ctx.fillStyle = isAgaram ? 'rgba(0, 240, 255, 0.12)' : 'rgba(117, 70, 232, 0.1)';
  ctx.fillRect(24, 34, c.width - 48, 68);
  ctx.fillStyle = isAgaram ? '#00f0ff' : '#7546E8';
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText(project.title.toUpperCase(), 42, 76);

  ctx.fillStyle = isAgaram ? '#a7f3d0' : '#475569';
  ctx.font = '18px sans-serif';
  ctx.fillText(project.subtitle, 28, 138);

  project.highlights.forEach((hl, i) => {
    const y = 178 + i * (project.device === 'laptop' ? 42 : 126);
    const h = project.device === 'laptop' ? 34 : 98;
    ctx.fillStyle = isAgaram ? 'rgba(16, 185, 129, 0.14)' : '#FFFFFF';
    ctx.strokeStyle = isAgaram ? '#10b981' : '#A78BFA';
    ctx.lineWidth = 2;
    ctx.fillRect(28, y, c.width - 56, h);
    ctx.strokeRect(28, y, c.width - 56, h);
    ctx.fillStyle = isAgaram ? '#ecfdf5' : '#17152A';
    ctx.font = project.device === 'laptop' ? '15px sans-serif' : '19px sans-serif';
    ctx.fillText('• ' + hl, 44, y + (project.device === 'laptop' ? 22 : 56));
  });

  if (project.device !== 'laptop') {
    ctx.fillStyle = isAgaram ? '#00f0ff' : '#7546E8';
    ctx.font = 'bold 17px monospace';
    ctx.fillText(project.stack.slice(0, 3).join(' • '), 28, c.height - 56);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  return tex;
}

function PalaceEnvironment({ active }) {
  const leftDoor = useRef();
  const rightDoor = useRef();

  useFrame(() => {
    const openAngle = active ? 1.25 : 0.9;
    if (leftDoor.current) leftDoor.current.rotation.y += (-openAngle - leftDoor.current.rotation.y) * 0.05;
    if (rightDoor.current) rightDoor.current.rotation.y += (openAngle - rightDoor.current.rotation.y) * 0.05;
  });

  return (
    <group position={[0, 0, -1.6]}>
      <mesh position={[-1.7, 0, 0]}>
        <cylinderGeometry args={[0.14, 0.18, 3.8, 14]} />
        <meshStandardMaterial color="#064e3b" metalness={0.4} roughness={0.5} />
      </mesh>
      <mesh position={[1.7, 0, 0]}>
        <cylinderGeometry args={[0.14, 0.18, 3.8, 14]} />
        <meshStandardMaterial color="#064e3b" metalness={0.4} roughness={0.5} />
      </mesh>
      <mesh position={[0, 1.0, 0]}>
        <torusGeometry args={[1.7, 0.055, 10, 40, Math.PI]} />
        <meshStandardMaterial color="#d4af37" metalness={0.85} roughness={0.2} />
      </mesh>
      <group ref={leftDoor} position={[-1.55, 0, 0.05]}>
        <mesh position={[0.75, 0, 0]}>
          <boxGeometry args={[1.5, 3.2, 0.06]} />
          <meshStandardMaterial color="#042f24" metalness={0.5} roughness={0.35} />
        </mesh>
      </group>
      <group ref={rightDoor} position={[1.55, 0, 0.05]}>
        <mesh position={[-0.75, 0, 0]}>
          <boxGeometry args={[1.5, 3.2, 0.06]} />
          <meshStandardMaterial color="#042f24" metalness={0.5} roughness={0.35} />
        </mesh>
      </group>
      <Float speed={2} rotationIntensity={1.2} floatIntensity={0.6}>
        <mesh position={[-1.45, 0.9, 1.4]}>
          <torusGeometry args={[0.2, 0.04, 12, 28]} />
          <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.15} />
        </mesh>
      </Float>
      <Float speed={1.8} rotationIntensity={1} floatIntensity={0.6}>
        <mesh position={[1.45, -0.7, 1.5]}>
          <octahedronGeometry args={[0.18, 0]} />
          <meshStandardMaterial color="#10b981" emissive="#047857" emissiveIntensity={0.6} roughness={0.1} />
        </mesh>
      </Float>
      <Sparkles count={40} scale={[5, 4, 3]} size={2.0} speed={0.4} color="#f5e199" />
    </group>
  );
}

function AgaramEnvironment() {
  return (
    <group>
      <Float speed={1.8} rotationIntensity={0.9} floatIntensity={0.6}>
        <mesh position={[-1.45, 0.95, 0.4]}>
          <icosahedronGeometry args={[0.2, 0]} />
          <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={0.45} />
        </mesh>
      </Float>
      <Float speed={1.5} rotationIntensity={0.8} floatIntensity={0.5}>
        <mesh position={[1.45, -0.85, 0.5]}>
          <dodecahedronGeometry args={[0.22, 0]} />
          <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={0.45} />
        </mesh>
      </Float>
      <Sparkles count={35} scale={[4.8, 3.8, 2.5]} size={2.2} speed={0.45} color="#00f0ff" />
    </group>
  );
}

function DeviceMesh({ project, screenIndex, hovered }) {
  const groupRef = useRef();

  const textures = useMemo(() => {
    if (project.screenshots && project.screenshots.length > 0) {
      const loader = new THREE.TextureLoader();
      return project.screenshots.map((s) => {
        const tex = loader.load(s.src);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        return tex;
      });
    }
    return [createCleanPreviewTexture(project)];
  }, [project]);

  const activeTexture = textures[screenIndex % textures.length] || textures[0];

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    const targetRotY = hovered ? Math.sin(t * 1.4) * 0.32 : Math.sin(t * 0.7) * 0.2;
    const targetRotX = hovered ? 0.08 : 0.03;
    groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * 0.08;
    groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * 0.08;
    groupRef.current.position.y = Math.sin(t * 1.3) * 0.07;
  });

  const isLaptop = project.device === 'laptop';
  const bezelColor =
    project.id === 'athirai' ? '#d4af37' : project.id === 'agaram' ? '#10b981' : '#7546E8';

  if (isLaptop) {
    return (
      <group ref={groupRef}>
        <mesh position={[0, 0.25, 0]}>
          <boxGeometry args={[2.8, 1.8, 0.08]} />
          <meshStandardMaterial color={bezelColor} metalness={0.7} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.25, 0.045]}>
          <planeGeometry args={[2.6, 1.62]} />
          <meshBasicMaterial map={activeTexture} />
        </mesh>
        <mesh position={[0, -0.72, 0.62]} rotation={[0.25, 0, 0]}>
          <boxGeometry args={[2.8, 0.07, 1.5]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.6} roughness={0.3} />
        </mesh>
      </group>
    );
  }

  return (
    <group ref={groupRef}>
      <mesh>
        <boxGeometry args={[1.56, 3.22, 0.13]} />
        <meshStandardMaterial color={bezelColor} metalness={0.78} roughness={0.22} />
      </mesh>
      <mesh>
        <boxGeometry args={[1.48, 3.12, 0.136]} />
        <meshStandardMaterial color="#0f172a" roughness={0.2} metalness={0.5} />
      </mesh>
      <mesh position={[0, 0, 0.072]}>
        <planeGeometry args={[1.4, 3.02]} />
        <meshBasicMaterial map={activeTexture} />
      </mesh>
    </group>
  );
}

export default function DeviceMockup3D({ project, screenIndex = 0 }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="w-full h-[310px] sm:h-[340px] rounded-2xl overflow-hidden relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, 4.6], fov: 42 }} gl={{ alpha: true }}>
        <ambientLight intensity={0.95} />
        <directionalLight position={[3, 4, 5]} intensity={1.7} color="#ffffff" />
        <pointLight
          position={[-3, -2, 3]}
          intensity={1.5}
          color={project.accent || '#7546E8'}
        />
        {project.id === 'athirai' && <PalaceEnvironment active={hovered} />}
        {project.id === 'agaram' && <AgaramEnvironment />}
        <DeviceMesh project={project} screenIndex={screenIndex} hovered={hovered} />
      </Canvas>
    </div>
  );
}
