import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import styled from 'styled-components';

const MusicButton = styled(motion.button)`
  position: fixed;
  bottom: 20px;
  left: 20px;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(0, 200, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 100;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(0, 200, 255, 0.1);
    border-color: rgba(0, 200, 255, 0.4);
    transform: scale(1.1);
  }
  
  svg {
    width: 24px;
    height: 24px;
    color: #00a8ff;
  }
`;

const Visualizer = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 60px;
  height: 60px;
  border-radius: 50%;
  pointer-events: none;
`;

const Bar = styled(motion.div)`
  position: absolute;
  width: 3px;
  background: #00a8ff;
  border-radius: 2px;
  bottom: 50%;
  left: 50%;
  transform-origin: bottom center;
`;

export default function BackgroundMusic({ muted, onToggle }) {
  const audioRef = useRef(null);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const sourceRef = useRef(null);
  const [bars, setBars] = useState([]);
  const animationFrameRef = useRef(null);

  // Initialize bars for visualization
  useEffect(() => {
    const newBars = Array.from({ length: 32 }).map((_, i) => ({
      id: i,
      rotation: (i / 32) * 360,
    }));
    setBars(newBars);
  }, []);

  // Setup audio context and analyzer
  const setupAudio = useCallback(() => {
   const audioRef = useRef(null);
const audioContextRef = useRef(null);
const analyserRef = useRef(null);
const sourceRef = useRef(null);

useEffect(() => {
  if (!audioRef.current) return;
  if (audioContextRef.current) return; // 🔑 PREVENT DUPLICATION

  const AudioContext = window.AudioContext || window.webkitAudioContext;
  const ctx = new AudioContext();

  const analyser = ctx.createAnalyser();
  analyser.fftSize = 256;

  const source = ctx.createMediaElementSource(audioRef.current);
  source.connect(analyser);
  analyser.connect(ctx.destination);

  audioContextRef.current = ctx;
  analyserRef.current = analyser;
  sourceRef.current = source;

  return () => {
    ctx.close();
  };
}, []);

  }, []);

  // Start visualization
  const startVisualization = useCallback(() => {
    if (!analyserRef.current || muted) return;

    const bufferLength = analyserRef.current.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const updateVisualizer = () => {
      if (!analyserRef.current || muted) return;

      analyserRef.current.getByteFrequencyData(dataArray);
      animationFrameRef.current = requestAnimationFrame(updateVisualizer);
    };

    animationFrameRef.current = requestAnimationFrame(updateVisualizer);
  }, [muted]);

  // Clean up audio context
  const cleanupAudio = useCallback(() => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }

    if (sourceRef.current) {
      sourceRef.current.disconnect();
      sourceRef.current = null;
    }

    if (analyserRef.current) {
      analyserRef.current.disconnect();
      analyserRef.current = null;
    }

    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
      audioContextRef.current.close().catch(console.warn);
    }
  }, []);

  // Handle audio initialization and cleanup
  useEffect(() => {
    if (!muted && audioRef.current) {
      setupAudio();
    } else {
      cleanupAudio();
    }

    return () => {
      cleanupAudio();
    };
  }, [muted, setupAudio, cleanupAudio]);

  // Handle audio element load
  const handleAudioLoad = useCallback(() => {
    if (!muted && audioRef.current) {
      setupAudio();
    }
  }, [muted, setupAudio]);

  // Resume audio context on user interaction
  const handleUserInteraction = useCallback(async () => {
    if (audioContextRef.current && audioContextRef.current.state === 'suspended') {
      try {
        await audioContextRef.current.resume();
      } catch (error) {
        console.warn('Failed to resume audio context:', error);
      }
    }
  }, []);

  // Add user interaction listeners
  useEffect(() => {
    const events = ['click', 'keydown', 'touchstart'];
    
    const handleInteraction = () => {
      handleUserInteraction();
      // Remove listeners after first interaction
      events.forEach(event => {
        document.removeEventListener(event, handleInteraction);
      });
    };

    events.forEach(event => {
      document.addEventListener(event, handleInteraction);
    });

    return () => {
      events.forEach(event => {
        document.removeEventListener(event, handleInteraction);
      });
    };
  }, [handleUserInteraction]);

  return (
    <>
      <audio
        ref={audioRef}
        src="https://assets.mixkit.co/music/preview/mixkit-tech-house-vibes-130.mp3"
        loop
        muted={muted}
        volume={0.3}
        onLoadedData={handleAudioLoad}
        preload="metadata"
      />
      
      <MusicButton
        onClick={onToggle}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onMouseDown={handleUserInteraction}
      >
        {muted ? <VolumeX /> : <Volume2 />}
        
        {!muted && (
          <Visualizer>
            {bars.map((bar, i) => (
              <Bar
                key={bar.id}
                style={{
                  left: '50%',
                  transform: `rotate(${bar.rotation}deg) translateX(30px)`,
                  height: `${Math.random() * 20 + 5}px`,
                }}
                animate={{
                  height: [
                    `${Math.random() * 15 + 5}px`,
                    `${Math.random() * 25 + 10}px`,
                    `${Math.random() * 15 + 5}px`,
                  ],
                }}
                transition={{
                  duration: 0.5,
                  repeat: Infinity,
                  repeatType: "reverse",
                  delay: i * 0.02,
                }}
              />
            ))}
          </Visualizer>
        )}
      </MusicButton>
    </>
  );
}