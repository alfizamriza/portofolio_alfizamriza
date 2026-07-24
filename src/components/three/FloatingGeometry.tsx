"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function Shapes() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    // Gentle mouse-parallax: the whole cluster tilts toward the pointer.
    const { x, y } = state.pointer;
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      x * 0.3,
      0.05
    );
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      -y * 0.2,
      0.05
    );
  });

  return (
    <group ref={group}>
      <Float speed={1.2} rotationIntensity={0.6} floatIntensity={1.4}>
        <mesh position={[-1.6, 0.6, 0]}>
          <torusGeometry args={[0.7, 0.03, 16, 100]} />
          <meshBasicMaterial color="#fffbf4" wireframe />
        </mesh>
      </Float>
      <Float speed={1.6} rotationIntensity={0.8} floatIntensity={1.8}>
        <mesh position={[1.4, -0.4, -0.5]}>
          <icosahedronGeometry args={[0.55, 0]} />
          <meshBasicMaterial color="#fffbf4" wireframe />
        </mesh>
      </Float>
      <Float speed={1} rotationIntensity={0.4} floatIntensity={1}>
        <mesh position={[0.2, 1.1, -1]}>
          <sphereGeometry args={[0.3, 8, 8]} />
          <meshBasicMaterial color="#fffbf4" wireframe />
        </mesh>
      </Float>
    </group>
  );
}

/**
 * Drop this into any section as an absolutely-positioned background.
 * Deliberately capped to a handful of wireframe primitives — no imported
 * models, no post-processing — so it stays light on low-end phones.
 */
export default function FloatingGeometry({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden>
      <Canvas
        camera={{ position: [0, 0, 4], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <Shapes />
      </Canvas>
    </div>
  );
}
