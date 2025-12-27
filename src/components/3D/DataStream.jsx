import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Box } from '@react-three/drei';
import * as THREE from 'three';

export function DataStream() {
  const streamRef = useRef();
  const dataPointsRef = useRef([]);

  // Create data stream points
  const dataPoints = useMemo(() => {
    const points = [];
    const count = 30;
    
    for (let i = 0; i < count; i++) {
      const t = i / count;
      const angle = t * Math.PI * 4;
      const radius = 3 + Math.sin(t * Math.PI * 2) * 0.5;
      
      points.push({
        position: [
          Math.cos(angle) * radius,
          (t - 0.5) * 8,
          Math.sin(angle) * radius
        ],
        size: Math.random() * 0.1 + 0.05,
        speed: Math.random() * 0.5 + 0.5,
        offset: Math.random() * Math.PI * 2
      });
    }
    
    return points;
  }, []);

  useFrame((state) => {
    if (streamRef.current) {
      streamRef.current.rotation.y = state.clock.elapsedTime * 0.02;
    }
    
    // Animate data points
    dataPointsRef.current.forEach((point, i) => {
      if (point) {
        const time = state.clock.elapsedTime;
        const dp = dataPoints[i];
        
        // Float up and down
        point.position.y = dp.position[1] + Math.sin(time * dp.speed + dp.offset) * 0.5;
        
        // Pulsing effect
        const scale = 1 + Math.sin(time * dp.speed * 2 + dp.offset) * 0.3;
        point.scale.setScalar(scale);
      }
    });
  });

  return (
    <group ref={streamRef} position={[-4, 0, -3]}>
      {dataPoints.map((point, i) => (
        <Box
          key={i}
          ref={el => dataPointsRef.current[i] = el}
          args={[point.size, point.size, point.size]}
          position={point.position}
        >
          <meshBasicMaterial
            color="#7209b7"
            transparent
            opacity={0.4}
            blending={THREE.AdditiveBlending}
          />
        </Box>
      ))}
      
      {/* Data stream line */}
      <LineCurve points={dataPoints.map(p => p.position)} />
    </group>
  );
}

function LineCurve({ points }) {
  const curve = useMemo(() => {
    const curvePoints = points.map(p => new THREE.Vector3(...p));
    return new THREE.CatmullRomCurve3(curvePoints);
  }, [points]);

  return (
    <mesh>
      <tubeGeometry args={[curve, 100, 0.02, 8, false]} />
      <meshBasicMaterial
        color="#4361ee"
        transparent
        opacity={0.2}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}