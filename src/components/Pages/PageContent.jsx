import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import styled from 'styled-components';

const LoadingFallback = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: #00a8ff;
  font-size: 1.2rem;
  
  &:after {
    content: '...';
    animation: dots 1.5s infinite;
  }
  
  @keyframes dots {
    0%, 20% { content: '.'; }
    40% { content: '..'; }
    60%, 100% { content: '...'; }
  }
`;

// Import all pages directly (no lazy loading for now to debug)
import {HomePage} from './HomePage';
import AboutPage from './AboutPage';
import {SkillsPage} from './SkillsPage';
import ProjectsPage from './ProjectsPage';
import ExperiencePage from './ExperiencePage';
import ContactPage from './ContactPage';

const pageComponents = {
  0: HomePage,
  1: AboutPage,
  2: SkillsPage,
  3: ProjectsPage,
  4: ExperiencePage,
  5: ContactPage
};

const pageVariants = {
  enter: (direction) => ({
    opacity: 0,
    x: direction > 0 ? 100 : -100,
    scale: 0.95
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1]
    }
  },
  exit: (direction) => ({
    opacity: 0,
    x: direction < 0 ? 100 : -100,
    scale: 0.95,
    transition: {
      duration: 0.3,
      ease: [0.22, 1, 0.36, 1]
    }
  })
};

export default function PageContent({ currentPage }) {
  const [prevPage, setPrevPage] = React.useState(currentPage);
  const direction = currentPage > prevPage ? 1 : -1;
  const CurrentPage = pageComponents[currentPage];

  React.useEffect(() => {
    setPrevPage(currentPage);
  }, [currentPage]);

  return (
    <AnimatePresence mode="wait" custom={direction}>
      <motion.div
        key={currentPage}
        custom={direction}
        variants={pageVariants}
        initial="enter"
        animate="center"
        exit="exit"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          pointerEvents: 'auto'
        }}
      >
        <CurrentPage />
      </motion.div>
    </AnimatePresence>
  );
}