import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Environment, PerspectiveCamera, ContactShadows, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

function SodaCan({ color = "#711F25", ...props }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Simple procedural soda can
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group {...props}>
        {/* Can Body */}
        <mesh ref={meshRef}>
          <cylinderGeometry args={[1, 1, 3, 32]} />
          <meshStandardMaterial 
            color={color} 
            metalness={0.9} 
            roughness={0.1} 
            envMapIntensity={2}
          />
        </mesh>
        
        {/* Can Top/Bottom (Metal) */}
        <mesh position={[0, 1.5, 0]}>
          <cylinderGeometry args={[1.01, 1, 0.1, 32]} />
          <meshStandardMaterial color="#C0C0C0" metalness={1} roughness={0.05} />
        </mesh>
        <mesh position={[0, -1.5, 0]}>
          <cylinderGeometry args={[1, 1.01, 0.1, 32]} />
          <meshStandardMaterial color="#C0C0C0" metalness={1} roughness={0.05} />
        </mesh>
      </group>
    </Float>
  );
}

export default function Scene() {
  return (
    <Canvas shadows dpr={[1, 2]}>
      <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={35} />
      <ambientLight intensity={0.5} />
      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} castShadow />
      <pointLight position={[-10, -10, -10]} intensity={1} color="#B31B1B" />
      
      <SodaCan position={[0, 0, 0]} rotation={[0.5, 0.2, 0]} />
      
      <Environment preset="city" />
      <ContactShadows 
        position={[0, -3.5, 0]} 
        opacity={0.4} 
        scale={20} 
        blur={2.4} 
        far={4.5} 
      />
    </Canvas>
  );
}
