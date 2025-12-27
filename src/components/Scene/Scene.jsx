import React, { useRef, useEffect, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float, Sparkles, Line, Text } from '@react-three/drei';
import * as THREE from 'three';
import { EffectComposer, Bloom, Vignette, ChromaticAberration } from '@react-three/postprocessing';
import { Particles } from '../3D/Particles';
import { TechOrbs } from '../3D/TechOrbs';
import { PageModels } from '../3D/PageModels';
import { NeuralNetwork } from '../3D/NeuralNetwork';
import { DataStream } from '../3D/DataStream';

export default function Scene({ currentPage }) {
  const { mouse } = useThree();
  const sceneRef = useRef();
  const [interactive, setInteractive] = useState(false);

  // Mouse interaction effect
  useFrame((state) => {
    if (sceneRef.current && interactive) {
      // Subtle scene rotation based on mouse
      sceneRef.current.rotation.y = mouse.x * 0.2;
      sceneRef.current.rotation.x = mouse.y * 0.1;
    }
  });

  // Toggle interactive mode on click
  useEffect(() => {
    const handleClick = () => setInteractive(!interactive);
    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, [interactive]);

  return (
    <>
      {/* Ambient lighting - subtle and scientific */}
      <ambientLight intensity={0.15} color="#4cc9f0" />
      
      {/* Directional light for models */}
      <directionalLight 
        position={[10, 10, 5]} 
        intensity={0.3} 
        color="#4361ee"
        castShadow
      />
      
      {/* Scientific accent lights */}
      <pointLight position={[5, 3, 0]} intensity={0.2} color="#7209b7" distance={20} decay={2} />
      <pointLight position={[-5, -3, 0]} intensity={0.2} color="#4cc9f0" distance={20} decay={2} />
      <pointLight position={[0, 5, -5]} intensity={0.15} color="#4361ee" distance={15} decay={2} />

      {/* Main scene group */}
      <group ref={sceneRef}>
        <Float speed={1} rotationIntensity={0.3} floatIntensity={0.5}>
          <PageModels currentPage={currentPage} />
        </Float>

        {/* Scientific elements */}
        <NeuralNetwork />
        <DataStream />
        <TechOrbs />
        
        {/* Subtle particles - not overwhelming */}
        <Particles count={200} />
      </group>

      {/* Scientific grid lines in 3D space */}
      <GridLines />
      
      {/* Coordinate axes for scientific feel */}
      <CoordinateAxes />

      {/* Subtle sparkles for data points */}
      <Sparkles 
        count={50} 
        size={1.5} 
        scale={30} 
        speed={0.1} 
        color="#4cc9f0"
        opacity={0.3}
      />

      {/* Post-processing effects */}
      <EffectComposer>
        <Bloom 
          luminanceThreshold={0.2}
          luminanceSmoothing={0.9}
          height={300}
          intensity={0.5}
        />
        <Vignette 
          eskil={false}
          offset={0.1}
          darkness={0.4}
        />
        <ChromaticAberration
          offset={[0.001, 0.001]}
        />
      </EffectComposer>
    </>
  );
}

// Grid Lines Component
function GridLines() {
  const gridRef = useRef();
  
  useFrame((state) => {
    if (gridRef.current) {
      gridRef.current.rotation.y = state.clock.elapsedTime * 0.01;
    }
  });

  const lines = [];
  const size = 20;
  const divisions = 20;

  // Create grid lines
  for (let i = 0; i <= divisions; i++) {
    const t = i / divisions;
    const x = (t - 0.5) * size;
    
    // XZ plane grid
    lines.push(
      <Line
        key={`x-${i}`}
        points={[[x, -size/2, -size/2], [x, -size/2, size/2]]}
        color="#4361ee"
        opacity={0.05}
        lineWidth={1}
        transparent
      />
    );
    
    lines.push(
      <Line
        key={`z-${i}`}
        points={[[-size/2, -size/2, x], [size/2, -size/2, x]]}
        color="#4361ee"
        opacity={0.05}
        lineWidth={1}
        transparent
      />
    );
  }

  return <group ref={gridRef}>{lines}</group>;
}

// Coordinate Axes Component
function CoordinateAxes() {
  const axesRef = useRef();
  
  useFrame((state) => {
    if (axesRef.current) {
      axesRef.current.rotation.y = state.clock.elapsedTime * 0.02;
    }
  });

  return (
    <group ref={axesRef} position={[-8, -3, -8]}>
      {/* X Axis */}
      <Line
        points={[[0, 0, 0], [4, 0, 0]]}
        color="#ff4757"
        lineWidth={2}
        opacity={0.3}
        transparent
      />
      <Text
        position={[4.5, 0, 0]}
        fontSize={0.3}
        color="#ff4757"
        opacity={0.5}
      >
        X
      </Text>

      {/* Y Axis */}
      <Line
        points={[[0, 0, 0], [0, 4, 0]]}
        color="#00ffaa"
        lineWidth={2}
        opacity={0.3}
        transparent
      />
      <Text
        position={[0, 4.5, 0]}
        fontSize={0.3}
        color="#00ffaa"
        opacity={0.5}
      >
        Y
      </Text>

      {/* Z Axis */}
      <Line
        points={[[0, 0, 0], [0, 0, 4]]}
        color="#4cc9f0"
        lineWidth={2}
        opacity={0.3}
        transparent
      />
      <Text
        position={[0, 0, 4.5]}
        fontSize={0.3}
        color="#4cc9f0"
        opacity={0.5}
      >
        Z
      </Text>
    </group>
  );
}