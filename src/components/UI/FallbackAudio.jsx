import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import styled from 'styled-components';

const AudioButton = styled.button`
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

export default function FallbackAudio({ muted, onToggle }) {
  const [audio] = useState(() => {
    try {
      const audio = new Audio('https://assets.mixkit.co/music/preview/mixkit-tech-house-vibes-130.mp3');
      audio.loop = true;
      audio.volume = 0.3;
      return audio;
    } catch (error) {
      console.warn('Audio not supported:', error);
      return null;
    }
  });

  useEffect(() => {
    if (!audio) return;

    if (muted) {
      audio.pause();
    } else {
      audio.play().catch(console.warn);
    }

    return () => {
      audio.pause();
    };
  }, [muted, audio]);

  if (!audio) return null;

  return (
    <AudioButton onClick={onToggle}>
      {muted ? <VolumeX /> : <Volume2 />}
    </AudioButton>
  );
}