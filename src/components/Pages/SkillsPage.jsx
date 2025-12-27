import React, { useRef } from 'react';
import styled from 'styled-components';
import { motion, useInView } from 'framer-motion';
import { 
  Brain, 
  Gamepad2, 
  Code2, 
  Cloud, 
  Smartphone,
  Cpu,
  Database,
  Server,
  Shield,
  Zap,
  Layers
} from 'lucide-react';

const SkillsContainer = styled.div`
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

const HeroTitle = styled(motion.h1)`
  font-size: clamp(2.5rem, 8vw, 4rem);
  background: linear-gradient(45deg, #00a8ff, #00ffaa);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 1.5rem;
  text-align: center;
  font-weight: 800;
`;

const HeroSubtitle = styled(motion.p)`
  font-size: clamp(1.2rem, 4vw, 1.8rem);
  color: #aaa;
  text-align: center;
  max-width: 800px;
  line-height: 1.6;
  margin-bottom: 3rem;
`;

const SkillsSection = styled.section`
  padding: 6rem 2rem;
  max-width: 1400px;
  margin: 0 auto;
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 4rem;
  background: linear-gradient(45deg, #00a8ff, #00ffaa);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-align: center;
`;

const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
`;

const SkillCategory = styled(motion.div)`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 2.5rem;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-10px);
    border-color: rgba(0, 200, 255, 0.3);
    box-shadow: 0 20px 40px rgba(0, 200, 255, 0.2);
  }
`;

const SkillHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 2rem;
  
  .skill-icon {
    width: 60px;
    height: 60px;
    border-radius: 15px;
    background: linear-gradient(45deg, rgba(0, 168, 255, 0.1), rgba(0, 255, 170, 0.1));
    display: flex;
    align-items: center;
    justify-content: center;
    
    svg {
      width: 30px;
      height: 30px;
      color: #00a8ff;
    }
  }
  
  h3 {
    font-size: 1.8rem;
    font-weight: 700;
    color: white;
    flex: 1;
  }
`;

const SkillItems = styled.ul`
  list-style: none;
  
  li {
    margin-bottom: 1.2rem;
    padding-left: 2rem;
    position: relative;
    color: #ccc;
    line-height: 1.6;
    font-size: 1.1rem;
    
    &:before {
      content: '▸';
      position: absolute;
      left: 0;
      color: #00ffaa;
      font-size: 1.2rem;
    }
    
    .skill-level {
      display: inline-block;
      margin-left: 0.5rem;
      font-size: 0.8rem;
      color: #666;
      font-weight: 500;
    }
  }
`;

const SkillBar = styled.div`
  margin-top: 1rem;
  height: 6px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
  overflow: hidden;
  
  .skill-progress {
    height: 100%;
    background: linear-gradient(90deg, #00a8ff, #00ffaa);
    border-radius: 3px;
    width: ${props => props.$level}%;
    transition: width 1s ease;
  }
`;

const TechStackSection = styled.section`
  padding: 6rem 2rem;
  background: rgba(0, 0, 0, 0.5);
`;

const TechGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1.5rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const TechItem = styled(motion.div)`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 15px;
  padding: 1.5rem;
  text-align: center;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(0, 200, 255, 0.1);
    transform: translateY(-5px);
  }
  
  .tech-name {
    color: white;
    font-weight: 600;
    margin-top: 0.8rem;
    font-size: 1rem;
  }
  
  .tech-level {
    color: #00ffaa;
    font-size: 0.8rem;
    margin-top: 0.3rem;
    font-weight: 500;
  }
`;

const ProficiencySection = styled.section`
  padding: 6rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const ProficiencyGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
  gap: 3rem;
  
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const ProficiencyCategory = styled.div`
  h3 {
    font-size: 1.5rem;
    color: white;
    margin-bottom: 1.5rem;
    font-weight: 600;
  }
`;

const ProficiencyItem = styled.div`
  margin-bottom: 1.5rem;
  
  .proficiency-header {
    display: flex;
    justify-content: space-between;
    margin-bottom: 0.5rem;
    
    span {
      color: #ccc;
      font-weight: 500;
    }
    
    .proficiency-percent {
      color: #00ffaa;
      font-weight: 600;
    }
  }
`;

const CTASection = styled.section`
  padding: 8rem 2rem;
  text-align: center;
  background: linear-gradient(180deg, transparent, rgba(0, 168, 255, 0.1));
`;

const CTAButton = styled(motion.a)`
  display: inline-flex;
  align-items: center;
  gap: 0.8rem;
  padding: 1.2rem 2.5rem;
  background: linear-gradient(45deg, #00a8ff, #00ffaa);
  color: #000;
  border-radius: 50px;
  font-weight: 600;
  text-decoration: none;
  font-size: 1.1rem;
  cursor: pointer;
  margin-top: 2rem;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 40px rgba(0, 200, 255, 0.4);
  }
`;

export function SkillsPage() {
  const skillsRef = useRef();
  const techRef = useRef();
  const proficiencyRef = useRef();
  
  const isInView = {
    skills: useInView(skillsRef, { once: true, amount: 0.3 }),
    tech: useInView(techRef, { once: true, amount: 0.3 }),
    proficiency: useInView(proficiencyRef, { once: true, amount: 0.3 })
  };

  const skillCategories = [
    {
      icon: <Brain />,
      title: 'AI & Machine Learning',
      items: [
        { name: 'Deep Learning (TensorFlow, PyTorch)', level: 95 },
        { name: 'Computer Vision', level: 90 },
        { name: 'Natural Language Processing', level: 85 },
        { name: 'Reinforcement Learning', level: 80 },
        { name: 'Model Deployment & Optimization', level: 90 }
      ]
    },
    {
      icon: <Gamepad2 />,
      title: 'Game Development',
      items: [
        { name: 'Unity Engine', level: 95 },
        { name: 'C# Game Programming', level: 90 },
        { name: '3D Graphics & Shaders', level: 85 },
        { name: 'Multiplayer Networking', level: 80 },
        { name: 'VR/AR Development', level: 85 }
      ]
    },
    {
      icon: <Code2 />,
      title: 'Full Stack Development',
      items: [
        { name: 'React & Three.js', level: 95 },
        { name: 'Node.js & Express', level: 90 },
        { name: 'TypeScript', level: 90 },
        { name: 'REST & GraphQL APIs', level: 85 },
        { name: 'Microservices Architecture', level: 85 }
      ]
    },
    {
      icon: <Cloud />,
      title: 'Cloud & DevOps',
      items: [
        { name: 'AWS & Azure', level: 85 },
        { name: 'Docker & Kubernetes', level: 80 },
        { name: 'CI/CD Pipelines', level: 85 },
        { name: 'Serverless Architecture', level: 80 },
        { name: 'Infrastructure as Code', level: 75 }
      ]
    },
    {
      icon: <Smartphone />,
      title: 'Mobile Development',
      items: [
        { name: 'React Native', level: 85 },
        { name: 'Flutter', level: 80 },
        { name: 'iOS & Android Native', level: 75 },
        { name: 'Cross-platform Solutions', level: 85 },
        { name: 'App Store Deployment', level: 80 }
      ]
    },
    {
      icon: <Cpu />,
      title: 'Unity Integration',
      items: [
        { name: 'WebGL Deployment', level: 90 },
        { name: 'Native Plugin Development', level: 85 },
        { name: 'Multi-platform Builds', level: 90 },
        { name: 'Performance Optimization', level: 85 },
        { name: 'Asset Pipeline Automation', level: 80 }
      ]
    }
  ];

  const technologies = [
    { name: 'React', level: 'Expert' },
    { name: 'Three.js', level: 'Expert' },
    { name: 'TypeScript', level: 'Expert' },
    { name: 'Node.js', level: 'Expert' },
    { name: 'Unity', level: 'Expert' },
    { name: 'C#', level: 'Expert' },
    { name: 'Python', level: 'Advanced' },
    { name: 'TensorFlow', level: 'Advanced' },
    { name: 'AWS', level: 'Advanced' },
    { name: 'Docker', level: 'Advanced' },
    { name: 'MongoDB', level: 'Advanced' },
    { name: 'GraphQL', level: 'Advanced' }
  ];

  const proficiencies = [
    {
      category: 'Frontend',
      skills: [
        { name: 'React/Next.js', percent: 95 },
        { name: 'Three.js/WebGL', percent: 90 },
        { name: 'TypeScript', percent: 90 },
        { name: 'Styled Components', percent: 85 },
        { name: 'Framer Motion', percent: 80 }
      ]
    },
    {
      category: 'Backend',
      skills: [
        { name: 'Node.js/Express', percent: 90 },
        { name: 'Python/FastAPI', percent: 85 },
        { name: 'Database Design', percent: 85 },
        { name: 'API Architecture', percent: 90 },
        { name: 'Authentication', percent: 85 }
      ]
    }
  ];

  return (
    <SkillsContainer>
      <HeroSection>
        <HeroBackground />
        <HeroTitle
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Technical Skills
        </HeroTitle>
        
        <HeroSubtitle
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          A comprehensive overview of my technical expertise across multiple domains
        </HeroSubtitle>
      </HeroSection>

      <SkillsSection ref={skillsRef}>
        <SectionTitle>Core Competencies</SectionTitle>
        <SkillsGrid>
          {skillCategories.map((category, index) => (
            <SkillCategory
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView.skills ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <SkillHeader>
                <div className="skill-icon">
                  {category.icon}
                </div>
                <h3>{category.title}</h3>
              </SkillHeader>
              
              <SkillItems>
                {category.items.map((item, idx) => (
                  <li key={idx}>
                    {item.name}
                    <span className="skill-level">{item.level}%</span>
                    <SkillBar $level={item.level}>
                      <motion.div 
                        className="skill-progress"
                        initial={{ width: 0 }}
                        animate={isInView.skills ? { width: `${item.level}%` } : {}}
                        transition={{ duration: 1, delay: index * 0.1 + idx * 0.05 }}
                      />
                    </SkillBar>
                  </li>
                ))}
              </SkillItems>
            </SkillCategory>
          ))}
        </SkillsGrid>
      </SkillsSection>

      <TechStackSection ref={techRef}>
        <SectionTitle>Technology Stack</SectionTitle>
        <TechGrid>
          {technologies.map((tech, index) => (
            <TechItem
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView.tech ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              whileHover={{ scale: 1.1 }}
            >
              <div className="tech-name">{tech.name}</div>
              <div className="tech-level">{tech.level}</div>
            </TechItem>
          ))}
        </TechGrid>
      </TechStackSection>

      <ProficiencySection ref={proficiencyRef}>
        <SectionTitle>Proficiency Levels</SectionTitle>
        <ProficiencyGrid>
          {proficiencies.map((proficiency, index) => (
            <ProficiencyCategory key={index}>
              <h3>{proficiency.category}</h3>
              {proficiency.skills.map((skill, idx) => (
                <ProficiencyItem key={idx}>
                  <div className="proficiency-header">
                    <span>{skill.name}</span>
                    <span className="proficiency-percent">{skill.percent}%</span>
                  </div>
                  <SkillBar $level={skill.percent}>
                    <motion.div 
                      className="skill-progress"
                      initial={{ width: 0 }}
                      animate={isInView.proficiency ? { width: `${skill.percent}%` } : {}}
                      transition={{ duration: 1, delay: index * 0.2 + idx * 0.1 }}
                    />
                  </SkillBar>
                </ProficiencyItem>
              ))}
            </ProficiencyCategory>
          ))}
        </ProficiencyGrid>
      </ProficiencySection>

      <CTASection>
        <SectionTitle>Ready to Leverage These Skills?</SectionTitle>
        <HeroSubtitle style={{ marginBottom: '2rem' }}>
          Let's discuss how my expertise can help bring your project to life.
        </HeroSubtitle>
        <CTAButton
          href="#contact"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Start a Project
        </CTAButton>
      </CTASection>
    </SkillsContainer>
  );
}