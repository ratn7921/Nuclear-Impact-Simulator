import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const Column = ({ x, speed, characters, fontSize }) => {
  const meshRef = useRef();
  const [yOffsets, setYOffsets] = useMemo(() => {
    const count = 30; // Number of characters in a column
    const offsets = Array.from({ length: count }, (_, i) => -i * fontSize * 1.5);
    return [offsets];
  }, [fontSize]);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.children.forEach((char, i) => {
        char.position.y -= speed * delta;
        if (char.position.y < -15) {
          char.position.y = 15;
        }
      });
    }
  });

  return (
    <group ref={meshRef} position={[x, 0, 0]}>
      {yOffsets.map((y, i) => (
        <mesh key={i} position={[0, y, 0]}>
          <textGeometry args={[characters[Math.floor(Math.random() * characters.length)], { size: 0.1, height: 0.05 }]} />
          <meshBasicMaterial color="#00ff41" transparent opacity={1 - (i / 30)} />
        </mesh>
      ))}
    </group>
  );
};

// Simplified Particle-based Matrix effect for performance
const MatrixParticles = () => {
  const count = 2000;
  const meshRef = useRef();

  const [positions, speeds] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 10;
      spd[i] = Math.random() * 2 + 1;
    }
    return [pos, spd];
  }, [count]);

  useFrame((state, delta) => {
    const { array } = meshRef.current.geometry.attributes.position;
    for (let i = 0; i < count; i++) {
        array[i * 3 + 1] -= speeds[i] * delta * 2;
        if (array[i * 3 + 1] < -15) {
            array[i * 3 + 1] = 15;
        }
    }
    meshRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#00ff41"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
};

const MatrixBackground = () => {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1, background: '#000' }}>
      <Canvas camera={{ position: [0, 0, 10], fov: 75 }}>
        <MatrixParticles />
        <ambientLight intensity={0.5} />
      </Canvas>
    </div>
  );
};

export default MatrixBackground;
