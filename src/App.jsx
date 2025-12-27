import React, { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Preload } from '@react-three/drei';
import { GlobalStyle } from './styles/GlobalStyle';
import  Navigation  from './components/UI/Navigation';
import  Scene  from './components/Scene/Scene';
import  LoadingScreen  from './components/UI/LoadingScreen';
import ThemeToggle from './components/UI/ThemeToggle';
import ErrorBoundary from './components/UI/ErrorBoundary';
import styled from 'styled-components';

// Lazy load heavy components
const PageContent = React.lazy(() => import('./components/Pages/PageContent'));

// Scientific grid overlay
const ScientificGrid = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: 
    linear-gradient(rgba(76, 201, 240, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(76, 201, 240, 0.03) 1px, transparent 1px);
  background-size: 50px 50px;
  pointer-events: none;
  z-index: -4;
`;

const Scanline = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--color-primary, #4cc9f0), transparent);
  animation: scanline 3s linear infinite;
  z-index: -3;
  pointer-events: none;
  opacity: 0.3;
  
  @keyframes scanline {
    0% { transform: translateY(-100%); }
    100% { transform: translateY(100vh); }
  }
`;

const UIOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  z-index: 100;
  
  .ui-content {
    pointer-events: auto;
  }
`;

const InteractionHint = styled.div`
  position: fixed;
  bottom: 20px;
  right: 20px;
  color: var(--color-gray, #8a8f98);
  font-size: 12px;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(10px);
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  font-family: var(--font-mono, 'Courier New', monospace);
  
  .hint-title {
    color: var(--color-primary, #4cc9f0);
    font-weight: 600;
    margin-bottom: 2px;
  }
  
  .hint-text {
    font-size: 11px;
    color: var(--color-gray, #8a8f98);
  }
`;

// Define default theme
const defaultTheme = {
  colors: {
    primary: '#4cc9f0',
    secondary: '#4361ee',
    accent: '#7209b7',
    background: '#0a0f1e',
    light: '#ffffff',
    dark: '#000000',
    gray: '#8a8f98'
  }
};

function App() {
  const [currentPage, setCurrentPage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [interactiveMode, setInteractiveMode] = useState(false);

  const pages = [
    { id: 0, title: 'Home', component: 'Home' },
    { id: 1, title: 'About', component: 'About' },
    { id: 2, title: 'Skills', component: 'Skills' },
    { id: 3, title: 'Projects', component: 'Projects' },
    { id: 4, title: 'Experience', component: 'Experience' },
    { id: 5, title: 'Contact', component: 'Contact' }
  ];

  useEffect(() => {
    // Apply default theme
    const root = document.documentElement;
    Object.entries(defaultTheme.colors).forEach(([key, value]) => {
      root.style.setProperty(`--color-${key}`, value);
    });
    document.body.style.backgroundColor = defaultTheme.colors.background;

    // Simulate loading
    const timer = setTimeout(() => setLoading(false), 2000);
    
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      switch (e.key) {
        case 'ArrowLeft':
          if (currentPage > 0) setCurrentPage(currentPage - 1);
          break;
        case 'ArrowRight':
          if (currentPage < pages.length - 1) setCurrentPage(currentPage + 1);
          break;
        case 'Home':
          setCurrentPage(0);
          break;
        case 'End':
          setCurrentPage(pages.length - 1);
          break;
        case 'i':
        case 'I':
          setInteractiveMode(!interactiveMode);
          break;
        default:
          const num = parseInt(e.key);
          if (num >= 1 && num <= 6) {
            setCurrentPage(num - 1);
          }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPage, pages.length, interactiveMode]);

  return (
    <ErrorBoundary>
      <GlobalStyle />
      {loading && <LoadingScreen onLoaded={() => setLoading(false)} />}
      
      <ScientificGrid />
      <Scanline />
      
      <div style={{ 
        position: 'relative', 
        width: '100vw', 
        height: '100vh',
        opacity: loading ? 0 : 1,
        transition: 'opacity 0.5s ease'
      }}>
        <UIOverlay>
          <div className="ui-content">
            <Navigation 
              pages={pages} 
              currentPage={currentPage} 
              onChangePage={setCurrentPage} 
            />
            <ThemeToggle />
          </div>
        </UIOverlay>
        
        <Suspense fallback={
          <div style={{ 
            position: 'absolute', 
            top: '50%', 
            left: '50%', 
            transform: 'translate(-50%, -50%)',
            color: 'var(--color-primary, #4cc9f0)',
            fontFamily: 'var(--font-mono, monospace)'
          }}>
            Loading content...
          </div>
        }>
          <PageContent currentPage={currentPage} />
        </Suspense>
        
        <Canvas
          camera={{ 
            position: [0, 0, 10], 
            fov: 50,
            near: 0.1,
            far: 1000
          }}
          style={{ 
            position: 'fixed', 
            top: 0, 
            left: 0, 
            width: '100%', 
            height: '100%', 
            zIndex: -5
          }}
          dpr={Math.min(window.devicePixelRatio, 2)}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
            stencil: false,
            depth: true,
          }}
          shadows={false}
          performance={{ min: 0.5 }}
        >
          <Suspense fallback={null}>
            <Scene currentPage={currentPage} />
            <OrbitControls 
              enableZoom={interactiveMode}
              enablePan={interactiveMode}
              enableRotate={interactiveMode}
              maxPolarAngle={Math.PI}
              minPolarAngle={0}
              maxDistance={25}
              minDistance={5}
              enableDamping={true}
              dampingFactor={0.05}
              rotateSpeed={0.5}
              zoomSpeed={0.8}
              panSpeed={0.8}
            />
            <Preload all />
          </Suspense>
        </Canvas>

        <InteractionHint>
          <div className="hint-title">Interaction Mode: {interactiveMode ? 'ON' : 'OFF'}</div>
          <div className="hint-text">Press 'I' to toggle • ←→ Navigate • 1-6 Pages</div>
          {interactiveMode && (
            <div className="hint-text" style={{ color: 'var(--color-accent, #7209b7)', marginTop: '4px' }}>
              Click & drag to orbit • Scroll to zoom
            </div>
          )}
        </InteractionHint>

        <div style={{
          position: 'fixed',
          bottom: '20px',
          left: '20px',
          color: 'var(--color-gray, #8a8f98)',
          fontSize: '11px',
          fontFamily: 'var(--font-mono, monospace)',
          opacity: 0.5
        }}>
          © {new Date().getFullYear()} Sourav Mukherjee
        </div>
      </div>
    </ErrorBoundary>
  );
}

export default App;