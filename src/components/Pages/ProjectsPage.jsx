import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Gamepad2, Brain, Cloud, Smartphone } from 'lucide-react';

const Container = styled.div`
  position: absolute;
  top: 10%;
  left: 5%;
  right: 5%;
  bottom: 10%;
  z-index: 10;
  overflow-y: auto;
  padding: 2rem;
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 3rem;
  background: linear-gradient(45deg, #00a8ff, #00ffaa);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-align: center;
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 2rem;
  padding: 1rem;
`;

const ProjectCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(0, 200, 255, 0.1);
  border-radius: 20px;
  padding: 2rem;
  cursor: pointer;
  transition: all 0.3s ease;
  height: 400px;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;

  &:hover {
    transform: translateY(-10px);
    border-color: rgba(0, 200, 255, 0.3);
    box-shadow: 0 20px 40px rgba(0, 200, 255, 0.2);
  }
`;

const ProjectHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.5rem;
`;

const ProjectIcon = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 12px;
  background: linear-gradient(45deg, #00a8ff, #00ffaa);
  display: flex;
  align-items: center;
  justify-content: center;
  
  svg {
    width: 24px;
    height: 24px;
    color: white;
  }
`;

const ProjectTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 600;
  flex: 1;
  margin-left: 1rem;
`;

const ProjectDescription = styled.p`
  color: #aaa;
  line-height: 1.6;
  margin-bottom: 1.5rem;
  flex: 1;
`;

const TechTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
`;

const Tag = styled.span`
  background: rgba(0, 200, 255, 0.1);
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.8rem;
  color: #00a8ff;
`;

const ProjectLinks = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: auto;
`;

const LinkButton = styled.a`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  text-decoration: none;
  color: white;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(0, 200, 255, 0.2);
    transform: translateY(-2px);
  }
  
  svg {
    width: 16px;
    height: 16px;
  }
`;

const ModalOverlay = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(10px);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
`;

const ModalContent = styled(motion.div)`
  background: rgba(20, 20, 30, 0.95);
  border: 1px solid rgba(0, 200, 255, 0.2);
  border-radius: 20px;
  padding: 3rem;
  max-width: 800px;
  max-height: 80vh;
  overflow-y: auto;
  position: relative;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: none;
  border: none;
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
  padding: 0.5rem;
  
  &:hover {
    color: #00ffaa;
  }
`;

export default function ProjectsPage() {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: 'AI-Powered Game Assistant',
      description: 'Intelligent NPC system using reinforcement learning for dynamic game interactions.',
      fullDescription: 'A sophisticated AI system that uses reinforcement learning to create adaptive NPC behavior in Unity games. The system learns from player interactions and evolves its strategies over time.',
      icon: <Brain />,
      tags: ['Unity', 'Python', 'TensorFlow', 'C#', 'ML-Agents'],
      demoLink: '#',
      githubLink: '#',
      category: 'AI + Gaming'
    },
    {
      id: 2,
      title: 'Cloud Gaming Platform',
      description: 'Real-time multiplayer gaming platform with Unity WebGL and AWS infrastructure.',
      fullDescription: 'A scalable cloud gaming solution supporting real-time multiplayer with Unity WebGL. Features include matchmaking, voice chat, and cross-platform play.',
      icon: <Cloud />,
      tags: ['Unity', 'AWS', 'WebRTC', 'Node.js', 'Docker'],
      demoLink: '#',
      githubLink: '#',
      category: 'Cloud + Gaming'
    },
    {
      id: 3,
      title: 'AR Shopping Experience',
      description: 'Augmented Reality shopping app with Unity and computer vision for product visualization.',
      fullDescription: 'Mobile AR application that allows users to visualize products in their space using computer vision and 3D rendering.',
      icon: <Smartphone />,
      tags: ['Unity', 'ARCore', 'ARKit', 'React Native', 'OpenCV'],
      demoLink: '#',
      githubLink: '#',
      category: 'Mobile + AR'
    },
    {
      id: 4,
      title: 'Neural Network Visualizer',
      description: '3D interactive visualization tool for understanding neural network architectures.',
      fullDescription: 'Educational tool that visualizes neural networks in 3D space, allowing users to interact with layers and see data flow in real-time.',
      icon: <Brain />,
      tags: ['Three.js', 'TensorFlow.js', 'React', 'WebGL', 'D3.js'],
      demoLink: '#',
      githubLink: '#',
      category: 'AI + Visualization'
    },
    {
      id: 5,
      title: 'Multiplayer VR Experience',
      description: 'Immersive VR social platform with Unity and Photon Networking.',
      fullDescription: 'Virtual reality platform supporting up to 50 concurrent users with spatial audio, avatar customization, and interactive environments.',
      icon: <Gamepad2 />,
      tags: ['Unity', 'VR', 'Photon', 'Oculus', 'SteamVR'],
      demoLink: '#',
      githubLink: '#',
      category: 'VR + Gaming'
    },
    {
      id: 6,
      title: 'AI Code Assistant',
      description: 'Intelligent code completion tool with machine learning for multiple programming languages.',
      fullDescription: 'VS Code extension that uses transformer models to provide intelligent code suggestions and refactoring recommendations.',
      icon: <Brain />,
      tags: ['TypeScript', 'Python', 'Transformers', 'VSCode API', 'FastAPI'],
      demoLink: '#',
      githubLink: '#',
      category: 'AI + Development'
    }
  ];

  return (
    <Container>
      <SectionTitle>Featured Projects</SectionTitle>
      
      <ProjectsGrid>
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            onClick={() => setSelectedProject(project)}
            whileHover={{ scale: 1.02 }}
          >
            <ProjectHeader>
              <ProjectIcon>
                {project.icon}
              </ProjectIcon>
              <ProjectTitle>{project.title}</ProjectTitle>
            </ProjectHeader>
            
            <ProjectDescription>{project.description}</ProjectDescription>
            
            <TechTags>
              {project.tags.map((tag, idx) => (
                <Tag key={idx}>{tag}</Tag>
              ))}
            </TechTags>
            
            <div style={{ color: '#00ffaa', fontSize: '0.9rem', marginBottom: '1rem' }}>
              {project.category}
            </div>
            
            <ProjectLinks>
              <LinkButton href={project.demoLink} target="_blank" onClick={(e) => e.stopPropagation()}>
                <ExternalLink /> Live Demo
              </LinkButton>
              <LinkButton href={project.githubLink} target="_blank" onClick={(e) => e.stopPropagation()}>
                <Github /> Code
              </LinkButton>
            </ProjectLinks>
          </ProjectCard>
        ))}
      </ProjectsGrid>

      <AnimatePresence>
        {selectedProject && (
          <ModalOverlay
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <ModalContent
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <CloseButton onClick={() => setSelectedProject(null)}>×</CloseButton>
              
              <ProjectHeader style={{ marginBottom: '2rem' }}>
                <ProjectIcon>
                  {selectedProject.icon}
                </ProjectIcon>
                <ProjectTitle>{selectedProject.title}</ProjectTitle>
              </ProjectHeader>
              
              <div style={{ color: '#00ffaa', fontSize: '1rem', marginBottom: '1rem' }}>
                {selectedProject.category}
              </div>
              
              <ProjectDescription style={{ fontSize: '1.1rem', marginBottom: '2rem' }}>
                {selectedProject.fullDescription}
              </ProjectDescription>
              
              <h4 style={{ marginBottom: '1rem', color: '#fff' }}>Technologies Used:</h4>
              <TechTags style={{ marginBottom: '2rem' }}>
                {selectedProject.tags.map((tag, idx) => (
                  <Tag key={idx} style={{ fontSize: '0.9rem', padding: '0.5rem 1rem' }}>
                    {tag}
                  </Tag>
                ))}
              </TechTags>
              
              <h4 style={{ marginBottom: '1rem', color: '#fff' }}>Key Features:</h4>
              <ul style={{ marginBottom: '2rem', color: '#aaa', lineHeight: '1.8' }}>
                <li>Real-time processing and rendering</li>
                <li>Scalable cloud architecture</li>
                <li>Cross-platform compatibility</li>
                <li>Machine learning integration</li>
                <li>Optimized for performance</li>
              </ul>
              
              <ProjectLinks>
                <LinkButton href={selectedProject.demoLink} target="_blank">
                  <ExternalLink /> View Live Demo
                </LinkButton>
                <LinkButton href={selectedProject.githubLink} target="_blank">
                  <Github /> View Source Code
                </LinkButton>
              </ProjectLinks>
            </ModalContent>
          </ModalOverlay>
        )}
      </AnimatePresence>
    </Container>
  );
}