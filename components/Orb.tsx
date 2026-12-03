'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Environment, Stars, Sparkles, TorusKnot } from '@react-three/drei';
import { useRef } from 'react';
import type { Group, Mesh } from 'three';

function Core() {
  const group = useRef<Group>(null);
  const core = useRef<Mesh>(null);
  const ringA = useRef<Mesh>(null);
  const ringB = useRef<Mesh>(null);

  useFrame((state, delta) => {
    if (!group.current || !core.current || !ringA.current || !ringB.current) return;
    const t = state.clock.elapsedTime;
    group.current.rotation.y += delta * 0.09;
    group.current.rotation.x = Math.sin(t * 0.18) * 0.12;
    core.current.rotation.y -= delta * 0.16;
    core.current.rotation.z = Math.sin(t * 0.22) * 0.12;
    ringA.current.rotation.x = 1.12 + Math.sin(t * 0.2) * 0.12;
    ringA.current.rotation.y += delta * 0.14;
    ringB.current.rotation.x = 0.32;
    ringB.current.rotation.y -= delta * 0.11;
    group.current.position.y = Math.sin(t * 0.55) * 0.08;
    group.current.rotation.y += state.pointer.x * delta * 0.08;
  });

  return (
    <group ref={group}>
      <Float speed={1.2} rotationIntensity={0.18} floatIntensity={0.35}>
        <mesh ref={core} scale={1.28}>
          <icosahedronGeometry args={[1, 48]} />
          <MeshDistortMaterial color="#a9aaff" roughness={0.12} metalness={0.88} distort={0.28} speed={1.15} />
        </mesh>
        <mesh scale={1.36}>
          <icosahedronGeometry args={[1, 2]} />
          <meshBasicMaterial color="#d9dcff" wireframe transparent opacity={0.17} />
        </mesh>
      </Float>
      <mesh ref={ringA} rotation={[1.12, 0, 0]}>
        <torusGeometry args={[1.92, 0.012, 12, 220]} />
        <meshStandardMaterial color="#9ea2ff" metalness={0.9} roughness={0.2} emissive="#5458d9" emissiveIntensity={0.6} />
      </mesh>
      <mesh ref={ringB} rotation={[0.32, 0, 0]}>
        <torusGeometry args={[2.18, 0.008, 10, 220]} />
        <meshStandardMaterial color="#6ee5d5" metalness={0.8} roughness={0.25} emissive="#2c988e" emissiveIntensity={0.5} />
      </mesh>
      <Float speed={0.8} rotationIntensity={0.4} floatIntensity={0.5}>
        <TorusKnot args={[0.18, 0.045, 160, 12, 2, 5]} position={[1.55, 0.95, 0.35]}>
          <meshStandardMaterial color="#d9d9ff" metalness={0.9} roughness={0.16} />
        </TorusKnot>
      </Float>
      <Sparkles count={110} scale={5.6} size={2.2} speed={0.24} color="#b9c0ff" />
    </group>
  );
}

export default function Orb() {
  return (
    <div className="orb-canvas" aria-label="Interactive animated metallic 3D sculpture">
      <Canvas camera={{ position: [0, 0, 6.5], fov: 38 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={0.55} />
        <pointLight position={[4, 5, 5]} intensity={42} color="#c2c4ff" />
        <pointLight position={[-5, -3, 2]} intensity={30} color="#48dbc9" />
        <pointLight position={[0, 4, -4]} intensity={22} color="#777aff" />
        <Core />
        <Stars radius={70} depth={35} count={1200} factor={2.2} saturation={0.25} fade speed={0.35} />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
