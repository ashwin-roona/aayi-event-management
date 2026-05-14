import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import { Suspense, useRef } from "react";
import type { Mesh } from "three";

function TorusKnot() {
  const ref = useRef<Mesh>(null);
  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x += delta * 0.15;
    ref.current.rotation.y += delta * 0.2;
    const { x, y } = state.mouse;
    ref.current.rotation.x += (y * 0.3 - ref.current.rotation.x) * 0.02;
    ref.current.rotation.y += (x * 0.3 - ref.current.rotation.y) * 0.02;
  });
  return (
    <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.2}>
      <mesh ref={ref} scale={1.4}>
        <torusKnotGeometry args={[1, 0.3, 200, 32]} />
        <MeshDistortMaterial color="#7546ff" emissive="#7546ff" emissiveIntensity={0.4} roughness={0.2} metalness={0.8} distort={0.25} speed={1.5} />
      </mesh>
    </Float>
  );
}

function Particles({ count = 80 }: { count?: number }) {
  const group = useRef<any>(null);
  useFrame((_, delta) => { if (group.current) group.current.rotation.y += delta * 0.05; });
  const items = Array.from({ length: count });
  return (
    <group ref={group}>
      {items.map((_, i) => {
        const r = 3 + Math.random() * 2;
        const a = (i / count) * Math.PI * 2;
        const y = (Math.random() - 0.5) * 4;
        return (
          <mesh key={i} position={[Math.cos(a) * r, y, Math.sin(a) * r]}>
            <sphereGeometry args={[0.04, 8, 8]} />
            <meshBasicMaterial color={i % 5 === 0 ? "#00E5FF" : "#9B6DFF"} />
          </mesh>
        );
      })}
    </group>
  );
}

export function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 50 }} dpr={[1, 1.5]}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.4} />
        <pointLight position={[5, 5, 5]} intensity={2} color="#7546ff" />
        <pointLight position={[-5, -3, -2]} intensity={1.5} color="#00E5FF" />
        <TorusKnot />
        <Particles />
      </Suspense>
    </Canvas>
  );
}

function FloatingShape({ position, geo }: { position: [number, number, number]; geo: "sphere" | "torus" | "octa" }) {
  return (
    <Float speed={1.2} rotationIntensity={0.8} floatIntensity={1.5}>
      <mesh position={position}>
        {geo === "sphere" && <icosahedronGeometry args={[0.6, 1]} />}
        {geo === "torus" && <torusGeometry args={[0.5, 0.18, 16, 64]} />}
        {geo === "octa" && <octahedronGeometry args={[0.7, 0]} />}
        <meshStandardMaterial color="#9B6DFF" emissive="#7546ff" emissiveIntensity={0.5} wireframe />
      </mesh>
    </Float>
  );
}

export function AmbientScene() {
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 50 }} dpr={[1, 1.5]}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.5} />
        <pointLight position={[5, 5, 5]} intensity={1.5} color="#7546ff" />
        <FloatingShape position={[-3, 1, 0]} geo="torus" />
        <FloatingShape position={[3, -1, -1]} geo="sphere" />
        <FloatingShape position={[0, 2, -2]} geo="octa" />
        <FloatingShape position={[-2, -2, 1]} geo="sphere" />
        <FloatingShape position={[2.5, 1.5, 1]} geo="torus" />
      </Suspense>
    </Canvas>
  );
}
