import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { motion, useAnimation, useInView } from 'framer-motion';
import { Code2, Cpu, Gamepad2, Cloud, Brain, Download, ArrowRight } from 'lucide-react';

const HomeContainer = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  overflow-y: auto;
  overflow-x: hidden;
  z-index: 10;
  
  &::-webkit-scrollbar {
    width: 8px;
  }
  
  &::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.05);
  }
  
  &::-webkit-scrollbar-thumb {
    background: rgba(0, 200, 255, 0.3);
    border-radius: 4px;
  }
`;

const HeroSection = styled.section`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 2rem;
  position: relative;
  overflow: hidden;
`;

const HeroBackground = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: radial-gradient(circle at 50% 50%, rgba(0, 168, 255, 0.1) 0%, transparent 50%);
  z-index: -1;
`;

const Title = styled(motion.h1)`
  font-size: clamp(3rem, 10vw, 5rem);
  background: linear-gradient(45deg, #00a8ff, #00ffaa, #ff00ff);
  background-size: 300% 300%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: gradient 8s ease infinite;
  margin-bottom: 1rem;
  font-weight: 800;
  line-height: 1.1;
  text-align: center;
  
  @keyframes gradient {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
`;

const Subtitle = styled(motion.h2)`
  font-size: clamp(1.2rem, 4vw, 2rem);
  color: #aaa;
  margin-bottom: 2rem;
  font-weight: 300;
  text-align: center;
  min-height: 3rem;
`;

const Description = styled(motion.p)`
  font-size: clamp(1rem, 3vw, 1.3rem);
  max-width: 800px;
  margin: 0 auto 3rem;
  line-height: 1.8;
  color: #ccc;
  text-align: center;
  padding: 0 1rem;
`;

const TechSection = styled.section`
  padding: 6rem 2rem;
  background: rgba(0, 0, 0, 0.5);
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 4rem;
  background: linear-gradient(45deg, #00a8ff, #00ffaa);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const TechGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const TechCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 2rem;
  text-align: center;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-10px);
    border-color: rgba(0, 200, 255, 0.3);
    box-shadow: 0 20px 40px rgba(0, 200, 255, 0.2);
  }
`;

const TechIcon = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 20px;
  background: linear-gradient(45deg, rgba(0, 168, 255, 0.1), rgba(0, 255, 170, 0.1));
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem;
  
  svg {
    width: 40px;
    height: 40px;
    color: #00a8ff;
  }
`;

const TechName = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: white;
`;

const TechDescription = styled.p`
  color: #aaa;
  line-height: 1.6;
  font-size: 0.95rem;
`;

const CTASection = styled.section`
  padding: 8rem 2rem;
  text-align: center;
  background: linear-gradient(180deg, transparent, rgba(0, 168, 255, 0.1));
`;

const CTAButtons = styled.div`
  display: flex;
  gap: 2rem;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 3rem;
`;

const Button = styled(motion.a)`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 1.2rem 2.5rem;
  border-radius: 50px;
  font-weight: 600;
  text-decoration: none;
  font-size: 1.1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &.primary {
    background: linear-gradient(45deg, #00a8ff, #00ffaa);
    color: #000;
    
    &:hover {
      transform: translateY(-5px);
      box-shadow: 0 15px 40px rgba(0, 200, 255, 0.4);
    }
  }
  
  &.secondary {
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    color: white;
    
    &:hover {
      background: rgba(255, 255, 255, 0.1);
      border-color: rgba(0, 200, 255, 0.3);
      transform: translateY(-5px);
    }
  }
  
  svg {
    width: 24px;
    height: 24px;
  }
`;

const StatsSection = styled.section`
  padding: 6rem 2rem;
  background: rgba(0, 0, 0, 0.3);
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 3rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const StatCard = styled(motion.div)`
  text-align: center;
  
  .stat-number {
    font-size: 3.5rem;
    font-weight: 800;
    background: linear-gradient(45deg, #00a8ff, #00ffaa);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    margin-bottom: 0.5rem;
  }
  
  .stat-label {
    color: #aaa;
    font-size: 1.1rem;
    font-weight: 500;
  }
`;

const FooterSection = styled.footer`
  padding: 3rem 2rem;
  text-align: center;
  color: #666;
  font-size: 0.9rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
`;

const Typewriter = styled.span`
  border-right: 3px solid #00ffaa;
  padding-right: 5px;
  animation: blink 1s infinite;
  
  @keyframes blink {
    0%, 100% { border-color: transparent; }
    50% { border-color: #00ffaa; }
  }
`;

export function HomePage() {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const roles = [
    'Full Stack Developer',
    'AI Engineer',
    'Game Developer',
    'Unity Expert',
    'Cloud Architect'
  ];

  const techData = [
    {
      icon: <Brain />,
      name: 'AI & Machine Learning',
      description: 'Building intelligent systems with TensorFlow, PyTorch, and custom neural networks'
    },
    {
      icon: <Gamepad2 />,
      name: 'Game Development',
      description: 'Creating immersive experiences with Unity, Unreal Engine, and WebGL'
    },
    {
      icon: <Code2 />,
      name: 'Full Stack',
      description: 'Developing scalable applications with React, Node.js, and modern frameworks'
    },
    {
      icon: <Cloud />,
      name: 'Cloud & DevOps',
      description: 'Architecting cloud solutions with AWS, Docker, and Kubernetes'
    }
  ];

  const stats = [
    { number: '50+', label: 'Projects Completed' },
    { number: '8+', label: 'Years Experience' },
    { number: '30+', label: 'Happy Clients' },
    { number: '15+', label: 'Technologies' }
  ];

  useEffect(() => {
    const handleType = () => {
      const i = loopNum % roles.length;
      const fullText = roles[i];

      setText(
        isDeleting
          ? fullText.substring(0, text.length - 1)
          : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 50 : 150);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, roles]);

  // Scroll animations
  const controls = useAnimation();
  const ref = useRef();
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [controls, isInView]);

  return (
    <HomeContainer>
      <HeroSection>
        <HeroBackground />
        <Title
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Sourav Mukherjee
        </Title>
        
        <Subtitle
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Typewriter>{text}</Typewriter>
        </Subtitle>
        
        <Description
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          Building cutting-edge solutions across AI, gaming, cloud, and full-stack development.
          Specializing in Unity integration and cross-platform applications with 8+ years of experience.
        </Description>
        
        <CTAButtons>
          <Button
            href="#projects"
            className="primary"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View My Work
            <ArrowRight />
          </Button>
          
          <Button
            href="/resume.pdf"
            className="secondary"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            download
          >
            Download Resume
            <Download />
          </Button>
        </CTAButtons>
      </HeroSection>

      <TechSection ref={ref}>
        <SectionTitle>Expertise</SectionTitle>
        <TechGrid>
          {techData.map((tech, index) => (
            <TechCard
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={controls}
              variants={{
                visible: { opacity: 1, y: 0 },
                hidden: { opacity: 0, y: 50 }
              }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <TechIcon>
                {tech.icon}
              </TechIcon>
              <TechName>{tech.name}</TechName>
              <TechDescription>{tech.description}</TechDescription>
            </TechCard>
          ))}
        </TechGrid>
      </TechSection>

      <StatsSection>
        <SectionTitle>By The Numbers</SectionTitle>
        <StatsGrid>
          {stats.map((stat, index) => (
            <StatCard
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={controls}
              variants={{
                visible: { opacity: 1, scale: 1 },
                hidden: { opacity: 0, scale: 0.8 }
              }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </StatCard>
          ))}
        </StatsGrid>
      </StatsSection>

      <CTASection>
        <SectionTitle>Ready to Build Something Amazing?</SectionTitle>
        <Description>
          Let's collaborate on your next project. Whether it's AI, gaming, or full-stack development,
          I have the expertise to bring your vision to life.
        </Description>
        <CTAButtons>
          <Button
            href="#contact"
            className="primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get In Touch
            <ArrowRight />
          </Button>
        </CTAButtons>
      </CTASection>

      <FooterSection>
        © {new Date().getFullYear()} Sourav Mukherjee. All rights reserved.
      </FooterSection>
    </HomeContainer>
  );
}