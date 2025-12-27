import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Menu, X, ChevronLeft, ChevronRight } from 'lucide-react';

const NavContainer = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: 1.5rem 2rem;
`;

const NavContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
`;

const Logo = styled(motion.div)`
  font-size: 1.5rem;
  font-weight: 700;
  background: linear-gradient(45deg, var(--color-primary), var(--color-secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  cursor: pointer;
  user-select: none;
`;

const DesktopNavList = styled(motion.ul)`
  display: flex;
  gap: 2rem;
  list-style: none;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 50px;
  padding: 0.8rem 2rem;
  
  @media (max-width: 768px) {
    display: none;
  }
`;

const MobileNavContainer = styled(motion.div)`
  position: fixed;
  top: 5rem;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.95);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 2rem;
  width: 90%;
  max-width: 300px;
  display: ${props => props.$isOpen ? 'block' : 'none'};
  z-index: 1001;
  
  @media (min-width: 769px) {
    display: none;
  }
`;

const MobileNavList = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const NavItem = styled.li`
  position: relative;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 500;
  color: ${props => props.$active ? 'var(--color-success)' : 'var(--color-gray)'};
  transition: color 0.3s ease;
  padding: 0.5rem 0;
  
  &:hover {
    color: var(--color-primary);
  }
  
  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: ${props => props.$active ? '100%' : '0'};
    height: 2px;
    background: linear-gradient(45deg, var(--color-primary), var(--color-secondary));
    transition: width 0.3s ease;
  }
  
  &:hover::after {
    width: 100%;
  }
`;

const MobileMenuButton = styled(motion.button)`
  display: none;
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  padding: 0.5rem;
  
  @media (max-width: 768px) {
    display: block;
  }
  
  svg {
    width: 24px;
    height: 24px;
  }
`;

const PageIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 1rem;
  
  span {
    font-size: 0.8rem;
    color: var(--color-gray);
  }
`;

const IndicatorDot = styled.div`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${props => props.$active ? 'var(--color-success)' : 'var(--color-dark-gray)'};
  cursor: pointer;
  
  &:hover {
    background: var(--color-primary);
    transform: scale(1.2);
  }
`;

const NavControls = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const NavButton = styled(motion.button)`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: white;
  
  &:hover {
    background: rgba(0, 200, 255, 0.1);
    border-color: rgba(0, 200, 255, 0.3);
  }
  
  &:disabled {
    opacity: 0.3;
    cursor: not-allowed;
  }
  
  svg {
    width: 20px;
    height: 20px;
  }
`;

export default function Navigation({ pages, currentPage, onChangePage }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handlePrev = () => {
    if (currentPage > 0) {
      onChangePage(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < pages.length - 1) {
      onChangePage(currentPage + 1);
    }
  };

  const handleDotClick = (index) => {
    onChangePage(index);
    setMobileOpen(false);
  };

  const renderNavItem = (page, isMobileList = false) => (
    <NavItem
      key={page.id}
      $active={currentPage === page.id}
      onClick={() => {
        onChangePage(page.id);
        if (isMobileList) setMobileOpen(false);
      }}
    >
      {page.title}
    </NavItem>
  );

  return (
    <NavContainer>
      <NavContent>
        <Logo
          onClick={() => onChangePage(0)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          SM
        </Logo>

        <MobileMenuButton
          onClick={() => setMobileOpen(!mobileOpen)}
          whileTap={{ scale: 0.9 }}
        >
          {mobileOpen ? <X /> : <Menu />}
        </MobileMenuButton>

        {!isMobile && (
          <DesktopNavList>
            {pages.map(page => renderNavItem(page))}
          </DesktopNavList>
        )}

        <NavControls>
          <NavButton
            onClick={handlePrev}
            disabled={currentPage === 0}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronLeft />
          </NavButton>
          
          <NavButton
            onClick={handleNext}
            disabled={currentPage === pages.length - 1}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronRight />
          </NavButton>
        </NavControls>
      </NavContent>

      <MobileNavContainer $isOpen={mobileOpen}>
        <MobileNavList>
          {pages.map(page => renderNavItem(page, true))}
        </MobileNavList>
        
        <PageIndicator>
          <span>Page</span>
          {pages.map((_, index) => (
            <IndicatorDot
              key={index}
              $active={currentPage === index}
              onClick={() => handleDotClick(index)}
            />
          ))}
        </PageIndicator>
      </MobileNavContainer>
    </NavContainer>
  );
}