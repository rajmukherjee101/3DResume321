import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion, useSpring } from 'framer-motion';

const ProgressContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: transparent;
  z-index: 1001;
  pointer-events: none;
`;

const ProgressBar = styled(motion.div)`
  height: 100%;
  background: linear-gradient(90deg, #00a8ff, #00ffaa);
  width: ${props => props.progress}%;
  box-shadow: 0 0 10px rgba(0, 200, 255, 0.5);
`;

const PageIndicator = styled.div`
  position: fixed;
  right: 20px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  gap: 10px;
  z-index: 1000;
`;

const PageDot = styled(motion.div)`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: ${props => props.active ? '#00ffaa' : '#333'};
  border: 2px solid ${props => props.active ? '#00a8ff' : 'transparent'};
  cursor: pointer;
  
  &:hover {
    transform: scale(1.3);
    background: #00a8ff;
  }
`;

export default function ScrollProgress({ pages, currentPage, onChangePage }) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const springProgress = useSpring(scrollProgress, {
    stiffness: 100,
    damping: 30
  });

  useEffect(() => {
    const calculateProgress = () => {
      const totalPages = pages.length;
      const progress = ((currentPage + 1) / totalPages) * 100;
      setScrollProgress(progress);
    };

    calculateProgress();
  }, [currentPage, pages.length]);

  return (
    <>
      <ProgressContainer>
        <ProgressBar progress={springProgress} />
      </ProgressContainer>
      
      <PageIndicator>
        {pages.map((_, index) => (
          <PageDot
            key={index}
            active={currentPage === index}
            onClick={() => onChangePage(index)}
            whileHover={{ scale: 1.3 }}
            whileTap={{ scale: 0.8 }}
            layoutId="pageDot"
          />
        ))}
      </PageIndicator>
    </>
  );
}