import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, Line } from '@react-three/drei';
import * as THREE from 'three';

export function NeuralNetwork() {
  const groupRef = useRef();
  const nodesRef = useRef([]);
  const connectionsRef = useRef([]);

  // Create neural network nodes
  const nodes = useMemo(() => {
    const nodeCount = 15;
    const nodes = [];
    
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        position: [
          (Math.random() - 0.5) * 8,
          (Math.random() - 0.5) * 4,
          (Math.random() - 0.5) * 8
        ],
        size: Math.random() * 0.2 + 0.1,
        color: new THREE.Color().setHSL(i / nodeCount, 0.7, 0.5)
      });
    }
    
    return nodes;
  }, []);

  // Create connections between nodes
  const connections = useMemo(() => {
    const conns = [];
    
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (Math.random() > 0.7) {
          const distance = Math.sqrt(
            Math.pow(nodes[i].position[0] - nodes[j].position[0], 2) +
            Math.pow(nodes[i].position[1] - nodes[j].position[1], 2) +
            Math.pow(nodes[i].position[2] - nodes[j].position[2], 2)
          );
          
          if (distance < 4) {
            conns.push({
              from: nodes[i].position,
              to: nodes[j].position,
              opacity: 0.1 + Math.random() * 0.1
            });
          }
        }
      }
    }
    
    return conns;
  }, [nodes]);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
    
    // Pulsing effect on nodes
    nodesRef.current.forEach((node, i) => {
      if (node) {
        const time = state.clock.elapsedTime;
        const scale = 1 + Math.sin(time * 2 + i) * 0.1;
        node.scale.setScalar(scale);
      }
    });
  });

  return (
    <group ref={groupRef} position={[3, 2, -5]}>
      {/* Neural network nodes */}
      {nodes.map((node, i) => (
        <Sphere
          key={i}
          ref={el => nodesRef.current[i] = el}
          args={[node.size, 16, 16]}
          position={node.position}
        >
          <meshBasicMaterial
            color={node.color}
            transparent
            opacity={0.3}
            blending={THREE.AdditiveBlending}
          />
        </Sphere>
      ))}
      
      {/* Neural connections */}
      {connections.map((conn, i) => (
        <Line
          key={i}
          points={[conn.from, conn.to]}
          color="#4cc9f0"
          opacity={conn.opacity}
          lineWidth={1}
          transparent
          dashed
          dashSize={0.2}
          gapSize={0.1}
        />
      ))}
    </group>
  );
}