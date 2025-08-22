import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage } from '@react-three/drei';

function Bullet() {
  return (
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      {/* Corps de la balle */}
      <cylinderGeometry args={[0.12, 0.12, 0.7, 32]} />
      <meshStandardMaterial color="#bfa76a" metalness={0.8} roughness={0.3} />
      {/* Pointe */}
      <mesh position={[0, 0.4, 0]}>
        <coneGeometry args={[0.12, 0.22, 32]} />
        <meshStandardMaterial color="#d70000" metalness={0.7} roughness={0.2} />
      </mesh>
      {/* Culot */}
      <mesh position={[0, -0.36, 0]}>
        <cylinderGeometry args={[0.14, 0.14, 0.08, 32]} />
        <meshStandardMaterial color="#444" metalness={0.6} roughness={0.4} />
      </mesh>
    </mesh>
  );
}

export default function SniperBullet3D() {
  return (
    <Canvas camera={{ position: [0, 0, 2.2], fov: 40 }} style={{ width: '100%', height: '100%' }}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[2, 2, 2]} intensity={0.7} />
      <Stage intensity={0.5} environment={null} shadows={false}>
        <Bullet />
      </Stage>
      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1.2} enablePan={false} />
    </Canvas>
  );
} 