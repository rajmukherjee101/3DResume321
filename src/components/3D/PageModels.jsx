import React, { Suspense, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Box, Sphere, Torus, Cylinder, Octahedron, Icosahedron, Dodecahedron } from '@react-three/drei';
import * as THREE from 'three';

export function PageModels({ currentPage }) {
  const modelsRef = useRef([]);

  useFrame((state) => {
    modelsRef.current.forEach((model) => {
      if (model) {
        model.rotation.y = state.clock.elapsedTime * 0.1;
      }
    });
  });

  // Scientific models for each page
  const pageModels = {
    0: () => (
      <Icosahedron
        ref={(el) => (modelsRef.current[0] = el)}
        args={[1.2, 0]}
        position={[0, 0, 0]}
      >
        <meshPhysicalMaterial
          color="#4cc9f0"
          emissive="#4cc9f0"
          emissiveIntensity={0.2}
          metalness={0.8}
          roughness={0.2}
          clearcoat={1}
          clearcoatRoughness={0}
          transparent
          opacity={0.9}
          wireframe
        />
      </Icosahedron>
    ),
    1: () => (
      <Dodecahedron
        ref={(el) => (modelsRef.current[1] = el)}
        args={[1.3, 0]}
        position={[0, 0, 0]}
      >
        <meshPhysicalMaterial
          color="#4361ee"
          emissive="#4361ee"
          emissiveIntensity={0.2}
          metalness={0.7}
          roughness={0.3}
          clearcoat={0.5}
          transparent
          opacity={0.8}
          wireframe
        />
      </Dodecahedron>
    ),
    2: () => (
      <TorusKnot
        ref={(el) => (modelsRef.current[2] = el)}
        args={[0.8, 0.2, 128, 16, 3, 7]}
        position={[0, 0, 0]}
      >
        <meshPhysicalMaterial
          color="#7209b7"
          emissive="#7209b7"
          emissiveIntensity={0.3}
          metalness={0.9}
          roughness={0.1}
          clearcoat={1}
          wireframe
        />
      </TorusKnot>
    ),
    3: () => (
      <Octahedron
        ref={(el) => (modelsRef.current[3] = el)}
        args={[1.4, 0]}
        position={[0, 0, 0]}
      >
        <meshPhysicalMaterial
          color="#4cc9f0"
          emissive="#4cc9f0"
          emissiveIntensity={0.2}
          metalness={0.8}
          roughness={0.2}
          clearcoat={1}
          transparent
          opacity={0.7}
          wireframe
        />
      </Octahedron>
    ),
    4: () => (
      <Cylinder
        ref={(el) => (modelsRef.current[4] = el)}
        args={[0.7, 0.7, 1.8, 16]}
        position={[0, 0, 0]}
      >
        <meshPhysicalMaterial
          color="#4361ee"
          emissive="#4361ee"
          emissiveIntensity={0.2}
          metalness={0.6}
          roughness={0.3}
          clearcoat={0.8}
          wireframe
        />
      </Cylinder>
    ),
    5: () => (
      <Sphere
        ref={(el) => (modelsRef.current[5] = el)}
        args={[1.1, 64, 64]}
        position={[0, 0, 0]}
      >
        <meshPhysicalMaterial
          color="#7209b7"
          emissive="#7209b7"
          emissiveIntensity={0.2}
          metalness={0.9}
          roughness={0.1}
          clearcoat={1}
          transparent
          opacity={0.6}
          wireframe
        />
      </Sphere>
    ),
  };

  const CurrentModel = pageModels[currentPage] || pageModels[0];

  return (
    <Suspense fallback={null}>
      <CurrentModel />
    </Suspense>
  );
}
import { forwardRef } from 'react';
const TorusKnot = forwardRef(function TorusKnot(
  { args, children, ...props },
  ref
) {
  return (
    <mesh ref={ref} {...props}>
      <torusKnotGeometry args={args} />
      {children}
    </mesh>
  );
});


export default TorusKnot;