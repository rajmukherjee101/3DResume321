import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Palette, Brain, Cpu, Zap } from 'lucide-react';

const ToggleContainer = styled(motion.div)`
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 1000;
`;

const ToggleButton = styled(motion.button)`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  
  svg {
    width: 24px;
    height: 24px;
    color: var(--color-primary, #4cc9f0);
  }
  
  &:hover {
    background: rgba(0, 200, 255, 0.1);
    border-color: rgba(0, 200, 255, 0.3);
  }
`;

const ThemeMenu = styled(motion.div)`
  position: absolute;
  top: 60px;
  right: 0;
  background: rgba(10, 15, 30, 0.95);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 15px;
  padding: 1.5rem;
  min-width: 220px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
`;

const ThemeOption = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  border-radius: 10px;
  cursor: pointer;
  margin-bottom: 0.8rem;
  background: ${props => props.$active ? 'rgba(0, 200, 255, 0.1)' : 'transparent'};
  border: 1px solid ${props => props.$active ? 'rgba(0, 200, 255, 0.3)' : 'transparent'};
  
  &:hover {
    background: rgba(255, 255, 255, 0.05);
  }
  
  svg {
    width: 20px;
    height: 20px;
    color: ${props => props.$active ? 'var(--color-accent, #7209b7)' : '#888'};
  }
  
  span {
    color: ${props => props.$active ? 'var(--color-light, #ffffff)' : '#aaa'};
    font-size: 0.95rem;
    font-weight: ${props => props.$active ? '600' : '400'};
  }
`;

// Define themes array with proper structure
const themes = [
  {
    id: 'research',
    name: 'Research Lab',
    colors: {
      primary: '#4cc9f0',
      secondary: '#4361ee',
      accent: '#7209b7',
      background: '#0a0f1e',
      light: '#ffffff',
      dark: '#000000'
    },
    icon: <Brain />
  },
  {
    id: 'cyber',
    name: 'Cyber Tech',
    colors: {
      primary: '#00ffaa',
      secondary: '#00a8ff',
      accent: '#ff00ff',
      background: '#050510',
      light: '#ffffff',
      dark: '#000000'
    },
    icon: <Cpu />
  },
  {
    id: 'dark',
    name: 'Dark Pro',
    colors: {
      primary: '#3a86ff',
      secondary: '#8338ec',
      accent: '#ff006e',
      background: '#0a0a0f',
      light: '#ffffff',
      dark: '#000000'
    },
    icon: <Moon />
  },
  {
    id: 'light',
    name: 'Light',
    colors: {
      primary: '#4361ee',
      secondary: '#3a0ca3',
      accent: '#7209b7',
      background: '#f8f9fa',
      light: '#000000',
      dark: '#ffffff'
    },
    icon: <Sun />
  }
];

export default function ThemeToggle() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState('research');

  // Safely apply theme
  const applyTheme = (selectedTheme) => {
    if (!selectedTheme || !selectedTheme.colors) {
      console.warn('Invalid theme selected:', selectedTheme);
      return;
    }

    const root = document.documentElement;
    Object.entries(selectedTheme.colors).forEach(([key, value]) => {
      root.style.setProperty(`--color-${key}`, value);
    });
    
    // Update body background
    document.body.style.backgroundColor = selectedTheme.colors.background;
    
    // Save to localStorage
    localStorage.setItem('portfolio-theme', selectedTheme.id);
  };

  useEffect(() => {
    // Initialize theme
    try {
      const savedTheme = localStorage.getItem('portfolio-theme');
      let themeToApply = themes.find(t => t.id === savedTheme);
      
      if (!themeToApply) {
        themeToApply = themes[0]; // Default to research theme
      }
      
      setTheme(themeToApply.id);
      applyTheme(themeToApply);
    } catch (error) {
      console.error('Error loading theme:', error);
      // Apply default theme
      applyTheme(themes[0]);
    }
  }, []);

  const handleThemeChange = (themeId) => {
    const selectedTheme = themes.find(t => t.id === themeId);
    if (selectedTheme) {
      setTheme(themeId);
      applyTheme(selectedTheme);
    }
    setOpen(false);
  };

  return (
    <ToggleContainer>
      <ToggleButton
        onClick={() => setOpen(!open)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <Palette />
      </ToggleButton>

      <AnimatePresence>
        {open && (
          <ThemeMenu
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            {themes.map((t) => (
              <ThemeOption
                key={t.id}
                $active={theme === t.id}
                onClick={() => handleThemeChange(t.id)}
                whileHover={{ x: 5 }}
                whileTap={{ scale: 0.98 }}
              >
                {t.icon}
                <span>{t.name}</span>
              </ThemeOption>
            ))}
          </ThemeMenu>
        )}
      </AnimatePresence>
    </ToggleContainer>
  );
}