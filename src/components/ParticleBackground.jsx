import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

function StarField({ count = 3000 }) {
  const ref = useRef();

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 80;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 80;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 80;
    }
    return pos;
  }, [count]);

  useFrame((state) => {
    ref.current.rotation.x = state.clock.elapsedTime * 0.015;
    ref.current.rotation.y = state.clock.elapsedTime * 0.008;
  });

  return (
    <Points ref={ref} positions={positions} stride={3}>
      <PointMaterial transparent color="#a8d8ea" size={0.08} sizeAttenuation depthWrite={false} opacity={0.6} />
    </Points>
  );
}

function FloatingMountains() {
  const meshRef = useRef();

  useFrame((state) => {
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.02;
    meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.3 - 4;
  });

  const geo = useMemo(() => {
    const g = new THREE.ConeGeometry(8, 6, 4);
    return g;
  }, []);

  return (
    <mesh ref={meshRef} geometry={geo} position={[0, -4, -15]}>
      <meshStandardMaterial color="#1a2a3a" wireframe opacity={0.3} transparent />
    </mesh>
  );
}

export default function ParticleBackground() {
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
      <Canvas camera={{ position: [0, 0, 20], fov: 60 }} gl={{ antialias: false }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#4fc3f7" />
        <StarField />
        <FloatingMountains />
      </Canvas>
    </div>
  );
}
