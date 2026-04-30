import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Sphere, Float, Environment } from '@react-three/drei';
import * as THREE from 'three';

function IridescentOrb() {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.18;
      groupRef.current.rotation.x = Math.sin(t * 0.3) * 0.12;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y = -t * 0.4;
      innerRef.current.rotation.z = t * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.6}>
        <Sphere args={[1.6, 128, 128]}>
          <MeshDistortMaterial
            color="#7c3aed"
            roughness={0.05}
            metalness={1}
            distort={0.45}
            speed={1.4}
            iridescence={1}
            iridescenceIOR={1.5}
            iridescenceThicknessRange={[100, 800]}
            envMapIntensity={1.4}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </Sphere>

        <Sphere ref={innerRef} args={[1.15, 64, 64]}>
          <MeshDistortMaterial
            color="#06b6d4"
            roughness={0}
            metalness={0.9}
            distort={0.65}
            speed={2}
            transparent
            opacity={0.55}
            iridescence={1}
            iridescenceIOR={2}
            iridescenceThicknessRange={[200, 1200]}
            envMapIntensity={1.6}
          />
        </Sphere>

        <Sphere args={[2.0, 32, 32]}>
          <meshBasicMaterial
            color="#a855f7"
            transparent
            opacity={0.06}
            side={THREE.BackSide}
          />
        </Sphere>
      </Float>
    </group>
  );
}

function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(200 * 3);
    for (let i = 0; i < 200; i++) {
      const r = 3 + Math.random() * 1.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        color="#c084fc"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

export default function Orb3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
    >
      <ambientLight intensity={0.2} />
      <directionalLight position={[5, 5, 5]} intensity={1.5} color="#a855f7" />
      <directionalLight position={[-5, -3, -5]} intensity={1.2} color="#06b6d4" />
      <pointLight position={[0, 3, 2]} intensity={2} color="#c084fc" />
      <pointLight position={[3, -2, 2]} intensity={1.5} color="#22d3ee" />

      <Environment preset="night" />

      <IridescentOrb />
      <ParticleField />
    </Canvas>
  );
}
