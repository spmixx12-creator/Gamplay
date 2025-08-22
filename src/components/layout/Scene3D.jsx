import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useGLTF, useProgress, Html } from '@react-three/drei';
import { motion } from 'framer-motion';

function RifleModel() {
  const modelRef = useRef();

  useFrame((state, delta) => {
    const scrollY = window.scrollY;
    const scrollMax = document.documentElement.scrollHeight - window.innerHeight;
    const scrollFraction = scrollY / scrollMax;
    
    const targetRotationY = Math.PI * 2 * scrollFraction;
    
    if (modelRef.current) {
      modelRef.current.rotation.y += (targetRotationY - modelRef.current.rotation.y) * 0.1;
    }
  });

  // Fallback geometry since the GLB file is corrupted
  return (
    <mesh ref={modelRef} position={[0, -1, 0]} scale={0.5}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#D70000" />
    </mesh>
  );
}

function Scene3D() {
  return (
    <div className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <ambientLight intensity={1.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#D70000" />
        <RifleModel />
      </Canvas>
    </div>
  );
}

// useGLTF.preload('/models/rifle.glb'); // Commented out since file is corrupted

export default Scene3D;