import React, { Suspense } from 'react';
import { useLoader } from '@react-three/fiber';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import { Html } from '@react-three/drei';

function PlaceholderModel() {
  return (
    <mesh>
      <icosahedronGeometry args={[1, 0]} />
      <meshStandardMaterial
        color="#00a8ff"
        wireframe
        transparent
        opacity={0.5}
      />
    </mesh>
  );
}

function LoadingFallback() {
  return (
    <Html center>
      <div style={{
        color: 'white',
        fontSize: '12px',
        background: 'rgba(0,0,0,0.5)',
        padding: '10px',
        borderRadius: '5px'
      }}>
        Loading 3D...
      </div>
    </Html>
  );
}

export default function DynamicModel({ modelPath }) {
  try {
    // For now, use placeholder models
    return (
      <Suspense fallback={<LoadingFallback />}>
        <PlaceholderModel />
      </Suspense>
    );
  } catch (error) {
    console.warn('Failed to load model, using placeholder:', error);
    return <PlaceholderModel />;
  }
}

// Generate random 3D models for different pages
export function RandomModel({ seed = 0 }) {
  const shapes = [
    <torusKnotGeometry args={[1, 0.3, 100, 16]} />,
    <octahedronGeometry args={[1.2, 0]} />,
    <dodecahedronGeometry args={[1, 0]} />,
    <torusGeometry args={[1, 0.4, 16, 100]} />,
    <coneGeometry args={[1, 2, 8]} />,
    <tetrahedronGeometry args={[1.5, 0]} />
  ];

  const materials = [
    <meshStandardMaterial color="#00a8ff" metalness={0.8} roughness={0.2} />,
    <meshStandardMaterial color="#ff00ff" metalness={0.7} roughness={0.3} />,
    <meshStandardMaterial color="#00ffaa" metalness={0.6} roughness={0.4} />,
    <meshStandardMaterial color="#ffaa00" metalness={0.9} roughness={0.1} />,
    <meshStandardMaterial color="#aa00ff" metalness={0.5} roughness={0.5} />,
    <meshStandardMaterial color="#ff0066" metalness={0.4} roughness={0.6} />
  ];

  const shapeIndex = seed % shapes.length;
  const materialIndex = (seed + 1) % materials.length;

  return (
    <mesh>
      {shapes[shapeIndex]}
      {materials[materialIndex]}
    </mesh>
  );
}