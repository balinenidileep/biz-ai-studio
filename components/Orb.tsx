'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Environment } from '@react-three/drei';
import { useRef } from 'react';
import type { Mesh } from 'three';
function Sculpture() {
  const mesh = useRef<Mesh>(null);
  useFrame((state, delta) => { if (mesh.current) { mesh.current.rotation.y += delta * 0.12; mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.22) * 0.16; } });
  return <Float speed={1.15} rotationIntensity={0.3} floatIntensity={0.65}><mesh ref={mesh} scale={1.72}><icosahedronGeometry args={[1, 32]} /><MeshDistortMaterial color="#8b8dff" roughness={0.16} metalness={0.78} distort={0.34} speed={1.7} /><mesh scale={1.12}><icosahedronGeometry args={[1, 16]} /><meshBasicMaterial color="#b9baff" wireframe transparent opacity={0.12} /></mesh></mesh></Float>;
}
export default function Orb() { return <div className="orb-canvas" aria-label="Abstract animated 3D sculpture"><Canvas camera={{ position: [0, 0, 5.4], fov: 42 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}><ambientLight intensity={1.25} /><pointLight position={[4, 4, 4]} intensity={38} color="#a7a8ff" /><pointLight position={[-4, -2, 2]} intensity={24} color="#35d9c4" /><Sculpture /><Environment preset="city" /></Canvas></div>; }
