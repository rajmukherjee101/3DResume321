import React, { useRef } from 'react';
import { Sphere, MeshWobbleMaterial } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function TechOrbs() {
  const orbsRef = useRef([]);

  const orbs = [
    { 
      position: [4, 1, -4], 
      color: '#4cc9f0', 
      speed: 0.3,
      size: 0.4 
    },
    { 
      position: [-3, -1, -5], 
      color: '#4361ee', 
      speed: 0.4,
      size: 0.35 
    },
    { 
      position: [2, -2, -6], 
      color: '#7209b7', 
      speed: 0.5,
      size: 0.3 
    },
    { 
      position: [-2, 2, -3], 
      color: '#4cc9f0', 
      speed: 0.35,
      size: 0.35 
    },
  ];

  useFrame((state) => {
    orbsRef.current.forEach((orb, index) => {
      if (orb) {
        const time = state.clock.elapsedTime;
        const { speed, position } = orbs[index];
        
        // Scientific orbital motion
        orb.position.x = position[0] + Math.sin(time * speed) * 0.5;
        orb.position.y = position[1] + Math.cos(time * speed * 1.2) * 0.3;
        orb.position.z = position[2] + Math.sin(time * speed * 0.8) * 0.4;
        
        orb.rotation.x = time * 0.2;
        orb.rotation.y = time * 0.3;
      }
    });
  });

  return (
    <>
      {orbs.map((orb, index) => (
        <Sphere
          key={index}
          ref={(el) => (orbsRef.current[index] = el)}
          args={[orb.size, 32, 32]}
          position={orb.position}
        >
          <MeshWobbleMaterial
            color={orb.color}
            emissive={orb.color}
            emissiveIntensity={0.2}
            metalness={0.8}
            roughness={0.2}
            factor={0.3}
            speed={0.5}
            transparent
            opacity={0.6}
          />
          <pointLight
            color={orb.color}
            intensity={1.5}
            distance={8}
            decay={2}
          />
        </Sphere>
      ))}
    </>
  );
}