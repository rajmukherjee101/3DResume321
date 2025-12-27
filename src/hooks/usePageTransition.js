import { useEffect, useState } from 'react';
import { useSpring } from '@react-spring/three';

export function usePageTransition(currentPage) {
  const [prevPage, setPrevPage] = useState(currentPage);

  const [springs, api] = useSpring(() => ({
    position: [0, 0, 0],
    rotation: [0, 0, 0],
    config: { mass: 1, tension: 280, friction: 60 }
  }));

  useEffect(() => {
    const direction = currentPage > prevPage ? 1 : -1;
    
    api.start({
      position: [direction * 10, 0, -5],
      rotation: [0, direction * Math.PI / 2, 0],
      onRest: () => {
        api.start({
          position: [0, 0, 0],
          rotation: [0, 0, 0]
        });
      }
    });

    setPrevPage(currentPage);
  }, [currentPage, api]);

  return springs;
}