import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  :root {
    // Research Lab Theme (Default)
    --color-primary: #4cc9f0;
    --color-secondary: #4361ee;
    --color-accent: #7209b7;
    --color-background: #0a0f1e;
    --color-surface: #121827;
    --color-light: #ffffff;
    --color-dark: #000000;
    --color-gray: #8a8f98;
    --color-success: #00ffaa;
    --color-warning: #ffaa00;
    --color-danger: #ff4757;
    
    --font-primary: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
    --font-mono: 'JetBrains Mono', 'Courier New', monospace;
    --font-scientific: 'SF Mono', 'Monaco', monospace;
    
    --radius-sm: 6px;
    --radius-md: 12px;
    --radius-lg: 20px;
    --radius-xl: 30px;
    
    --shadow-sm: 0 2px 8px rgba(0, 0, 0, 0.3);
    --shadow-md: 0 8px 30px rgba(0, 0, 0, 0.4);
    --shadow-lg: 0 20px 60px rgba(0, 0, 0, 0.5);
    --shadow-glow: 0 0 30px rgba(76, 201, 240, 0.3);
    
    --transition-fast: 0.15s ease;
    --transition-normal: 0.3s ease;
    --transition-slow: 0.5s ease;
    
    --z-background: -10;
    --z-content: 1;
    --z-navigation: 100;
    --z-modal: 1000;
    --z-tooltip: 1100;
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html, body, #root {
    width: 100%;
    height: 100%;
    overflow: hidden;
  }

  body {
    background: var(--color-background);
    color: var(--color-light);
    font-family: var(--font-primary);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    overflow-x: hidden;
    transition: background-color var(--transition-normal);
  }

  #root {
    position: relative;
    isolation: isolate;
  }

  ::selection {
    background: rgba(76, 201, 240, 0.3);
    color: var(--color-light);
  }

  /* Custom Scrollbar */
  ::-webkit-scrollbar {
    width: 10px;
    height: 10px;
  }

  ::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.05);
    border-radius: var(--radius-md);
  }

  ::-webkit-scrollbar-thumb {
    background: linear-gradient(45deg, var(--color-primary), var(--color-secondary));
    border-radius: var(--radius-md);
    
    &:hover {
      background: linear-gradient(45deg, var(--color-primary), var(--color-accent));
    }
  }

  /* Typography */
  h1, h2, h3, h4, h5, h6 {
    font-weight: 700;
    line-height: 1.2;
    margin-bottom: 1rem;
  }

  h1 {
    font-size: clamp(2.5rem, 8vw, 4rem);
  }

  h2 {
    font-size: clamp(2rem, 6vw, 3rem);
  }

  h3 {
    font-size: clamp(1.5rem, 4vw, 2rem);
  }

  p {
    line-height: 1.7;
    margin-bottom: 1.5rem;
  }

  a {
    color: var(--color-primary);
    text-decoration: none;
    transition: color var(--transition-normal);
    
    &:hover {
      color: var(--color-accent);
    }
  }

  button {
    font-family: inherit;
    border: none;
    background: none;
    cursor: pointer;
    transition: all var(--transition-normal);
    
    &:focus {
      outline: 2px solid var(--color-primary);
      outline-offset: 2px;
    }
    
    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  input, textarea {
    font-family: inherit;
    color: inherit;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: var(--radius-md);
    padding: 0.75rem 1rem;
    transition: all var(--transition-normal);
    
    &:focus {
      outline: none;
      border-color: var(--color-primary);
      box-shadow: var(--shadow-glow);
      background: rgba(255, 255, 255, 0.08);
    }
    
    &::placeholder {
      color: var(--color-gray);
    }
  }

  /* Utility Classes */
  .glass {
    background: rgba(255, 255, 255, 0.05);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.1);
  }

  .gradient-text {
    background: linear-gradient(45deg, var(--color-primary), var(--color-secondary), var(--color-accent));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .scientific-grid {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-image: 
      linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
    background-size: 50px 50px;
    pointer-events: none;
    z-index: -5;
  }

  /* Animations */
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.7; }
  }

  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-20px); }
  }

  @keyframes scanline {
    0% { transform: translateY(-100%); }
    100% { transform: translateY(100vh); }
  }

  .pulse {
    animation: pulse 2s ease-in-out infinite;
  }

  .float {
    animation: float 6s ease-in-out infinite;
  }

  .scanline {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, var(--color-primary), transparent);
    animation: scanline 2s linear infinite;
    z-index: 100;
    pointer-events: none;
  }

  /* Responsive */
  @media (max-width: 768px) {
    :root {
      font-size: 14px;
    }
    
    .scientific-grid {
      background-size: 30px 30px;
    }
  }

  @media (max-width: 480px) {
    :root {
      font-size: 13px;
    }
  }
`;