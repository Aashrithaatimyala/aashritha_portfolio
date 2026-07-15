"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const N = 110;
const BOUNDS = new THREE.Vector3(9, 4.5, 3.5);
const LINK_DIST = 2.1;
const MAX_LINKS = 500;

function Network() {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const groupRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  const { positions, velocities, linePositions } = useMemo(() => {
    const positions = new Float32Array(N * 3);
    const velocities = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      positions[i * 3] = (Math.random() - 0.5) * BOUNDS.x * 2;
      positions[i * 3 + 1] = (Math.random() - 0.5) * BOUNDS.y * 2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * BOUNDS.z * 2;
      velocities[i * 3] = (Math.random() - 0.5) * 0.004;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.004;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.004;
    }
    const linePositions = new Float32Array(MAX_LINKS * 6);
    return { positions, velocities, linePositions };
  }, []);

  useFrame(() => {
    // Drift + soft bounce inside bounds.
    for (let i = 0; i < N; i++) {
      for (let a = 0; a < 3; a++) {
        const idx = i * 3 + a;
        positions[idx] += velocities[idx];
        const bound = a === 0 ? BOUNDS.x : a === 1 ? BOUNDS.y : BOUNDS.z;
        if (positions[idx] > bound || positions[idx] < -bound) velocities[idx] *= -1;
      }
    }
    // Rebuild connection lines between near neighbours.
    let l = 0;
    for (let i = 0; i < N && l < MAX_LINKS; i++) {
      for (let j = i + 1; j < N && l < MAX_LINKS; j++) {
        const dx = positions[i * 3] - positions[j * 3];
        const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
        const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
        if (dx * dx + dy * dy + dz * dz < LINK_DIST * LINK_DIST) {
          linePositions.set(
            [
              positions[i * 3],
              positions[i * 3 + 1],
              positions[i * 3 + 2],
              positions[j * 3],
              positions[j * 3 + 1],
              positions[j * 3 + 2],
            ],
            l * 6
          );
          l++;
        }
      }
    }
    if (pointsRef.current) {
      (pointsRef.current.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    }
    if (linesRef.current) {
      const geo = linesRef.current.geometry;
      (geo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
      geo.setDrawRange(0, l * 2);
    }
    // Gentle pointer parallax on the whole network.
    if (groupRef.current) {
      groupRef.current.rotation.y += (pointer.x * 0.12 - groupRef.current.rotation.y) * 0.04;
      groupRef.current.rotation.x += (-pointer.y * 0.08 - groupRef.current.rotation.x) * 0.04;
    }
  });

  return (
    <group ref={groupRef}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#55617a" size={0.055} transparent opacity={0.55} sizeAttenuation />
      </points>
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#d9930d" transparent opacity={0.16} />
      </lineSegments>
    </group>
  );
}

export default function HeroField() {
  return (
    <Canvas
      className="hero-field"
      style={{ position: "absolute", inset: 0 }}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 7], fov: 55 }}
      gl={{ antialias: true, alpha: true }}
    >
      <Network />
    </Canvas>
  );
}
