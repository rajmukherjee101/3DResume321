import React, { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useMouseMove } from '../../hooks/useMouseMove';

export default function MouseEffects() {
  const groupRef = useRef();
  const raycaster = new THREE.Raycaster();
  const mouse = useMouseMove();
  const { camera, scene } = useThree();

  useFrame((state) => {
    if (groupRef.current) {
      // Update raycaster with current mouse position
      raycaster.setFromCamera(mouse, camera);
      
      // Find intersected objects
      const intersects = raycaster.intersectObjects(scene.children, true);
      
      // Add glow effect to hovered objects
      groupRef.current.children.forEach((child) => {
        if (child.isMesh) {
          const isHovered = intersects.some(intersect => intersect.object === child);
          
          if (isHovered) {
            child.material.emissiveIntensity = 0.5;
            child.scale.setScalar(1.1);
          } else {
            child.material.emissiveIntensity = 0.1;
            child.scale.setScalar(1);
          }
        }
      });
      
      // Follow mouse with subtle movement
      groupRef.current.position.x = mouse.x * 2;
      groupRef.current.position.y = mouse.y * 2;
    }
  });

  // Create interactive particles that follow mouse
  const particles = Array.from({ length: 20 }).map((_, i) => ({
    position: [
      (Math.random() - 0.5) * 10,
      (Math.random() - 0.5) * 10,
      (Math.random() - 0.5) * 10
    ],
    size: Math.random() * 0.1 + 0.05,
    color: new THREE.Color().setHSL(Math.random(), 0.8, 0.7)
  }));

  return (
    <group ref={groupRef}>
      {particles.map((particle, i) => (
        <mesh key={i} position={particle.position}>
          <sphereGeometry args={[particle.size, 16, 16]} />
          <meshBasicMaterial
            color={particle.color}
            transparent
            opacity={0.3}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}
    </group>
  );
}