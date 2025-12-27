import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Cpu, Zap, Battery, Thermometer } from 'lucide-react';

const MonitorContainer = styled(motion.div)`
  position: fixed;
  bottom: 80px;
  left: 20px;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 1rem;
  font-family: 'Courier New', monospace;
  font-size: 12px;
  color: #00ffaa;
  z-index: 1000;
  user-select: none;
  min-width: 200px;
`;

const MonitorHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.8rem;
  color: #00a8ff;
  
  svg {
    width: 16px;
    height: 16px;
  }
`;

const MonitorItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
  
  span:first-child {
    color: #aaa;
  }
  
  span:last-child {
    color: ${props => {
      if (props.value > 80) return '#ff6464';
      if (props.value > 60) return '#ffaa00';
      return '#00ffaa';
    }};
  }
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 4px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 2px;
  margin-top: 0.3rem;
  overflow: hidden;
`;

const ProgressFill = styled(motion.div)`
  height: 100%;
  background: ${props => {
    if (props.value > 80) return '#ff6464';
    if (props.value > 60) return '#ffaa00';
    return '#00ffaa';
  }};
  border-radius: 2px;
  width: ${props => props.value}%;
`;

export default function PerformanceMonitor() {
  const [fps, setFps] = useState(60);
  const [memory, setMemory] = useState(0);
  const [cpu, setCpu] = useState(0);
  const [gpu, setGpu] = useState(0);
  const [visible, setVisible] = useState(false);
  
  const frameCount = useRef(0);
  const lastTime = useRef(performance.now());
  const frameTimes = useRef([]);

  useEffect(() => {
    const updateMetrics = () => {
      // Calculate FPS
      const now = performance.now();
      frameCount.current++;
      
      if (now >= lastTime.current + 1000) {
        const currentFps = Math.round((frameCount.current * 1000) / (now - lastTime.current));
        setFps(currentFps);
        frameCount.current = 0;
        lastTime.current = now;
      }
      
      // Simulate memory usage (in production, use performance.memory if available)
      const simulatedMemory = Math.min(100, Math.round(Math.random() * 20 + 70));
      setMemory(simulatedMemory);
      
      // Simulate CPU usage
      const simulatedCpu = Math.min(100, Math.round(Math.random() * 30 + 50));
      setCpu(simulatedCpu);
      
      // Simulate GPU usage
      const simulatedGpu = Math.min(100, Math.round(Math.random() * 25 + 55));
      setGpu(simulatedGpu);
    };

    const interval = setInterval(updateMetrics, 500);
    
    // Toggle visibility with Ctrl+Shift+P
    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'P') {
        setVisible(!visible);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    
    return () => {
      clearInterval(interval);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  if (!visible) return null;

  return (
    <MonitorContainer
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <MonitorHeader>
        <Cpu />
        <span>SYSTEM MONITOR</span>
      </MonitorHeader>
      
      <MonitorItem value={fps}>
        <span>FPS</span>
        <span>{fps}</span>
      </MonitorItem>
      <ProgressBar>
        <ProgressFill value={(fps / 60) * 100} />
      </ProgressBar>
      
      <MonitorItem value={memory}>
        <span>MEMORY</span>
        <span>{memory}%</span>
      </MonitorItem>
      <ProgressBar>
        <ProgressFill value={memory} />
      </ProgressBar>
      
      <MonitorItem value={cpu}>
        <span>CPU</span>
        <span>{cpu}%</span>
      </MonitorItem>
      <ProgressBar>
        <ProgressFill value={cpu} />
      </ProgressBar>
      
      <MonitorItem value={gpu}>
        <span>GPU</span>
        <span>{gpu}%</span>
      </MonitorItem>
      <ProgressBar>
        <ProgressFill value={gpu} />
      </ProgressBar>
      
      <div style={{ 
        fontSize: '10px', 
        color: '#666', 
        marginTop: '0.8rem', 
        textAlign: 'center' 
      }}>
        Press Ctrl+Shift+P to toggle
      </div>
    </MonitorContainer>
  );
}