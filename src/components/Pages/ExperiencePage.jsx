import React, { useRef } from 'react';
import styled from 'styled-components';
import { motion, useInView } from 'framer-motion';
import { 
  Briefcase, 
  GraduationCap, 
  Award, 
  Rocket, 
  Code, 
  Users,
  Gamepad2,
  Cloud,
  Smartphone,
  Cpu
} from 'lucide-react';

const Container = styled.div`
  position: absolute;
  top: 10%;
  left: 10%;
  right: 10%;
  bottom: 10%;
  z-index: 10;
  overflow-y: auto;
  padding: 2rem;
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 4rem;
  background: linear-gradient(45deg, #00a8ff, #00ffaa);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-align: center;
`;

const TimelineContainer = styled.div`
  position: relative;
  max-width: 800px;
  margin: 0 auto;
  
  &:before {
    content: '';
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    width: 2px;
    height: 100%;
    background: linear-gradient(to bottom, transparent, #00a8ff, transparent);
  }
`;

const TimelineItem = styled(motion.div)`
  display: flex;
  justify-content: ${props => props.index % 2 === 0 ? 'flex-end' : 'flex-start'};
  margin-bottom: 4rem;
  width: 100%;
`;

const TimelineContent = styled.div`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(0, 200, 255, 0.1);
  border-radius: 15px;
  padding: 2rem;
  width: 45%;
  position: relative;
  
  &:before {
    content: '';
    position: absolute;
    top: 20px;
    ${props => props.index % 2 === 0 ? 'left: -10px' : 'right: -10px'};
    width: 20px;
    height: 20px;
    background: #00a8ff;
    border-radius: 50%;
    box-shadow: 0 0 20px #00a8ff;
  }
`;

const TimelineIcon = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: linear-gradient(45deg, #00a8ff, #00ffaa);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
  
  svg {
    width: 30px;
    height: 30px;
    color: white;
  }
`;

const TimelineDate = styled.div`
  font-size: 0.9rem;
  color: #00ffaa;
  margin-bottom: 0.5rem;
  font-weight: 500;
`;

const TimelineTitle = styled.h3`
  font-size: 1.3rem;
  margin-bottom: 0.5rem;
  font-weight: 600;
`;

const TimelineSubtitle = styled.p`
  color: #aaa;
  font-size: 1rem;
  margin-bottom: 1rem;
`;

const TimelineDescription = styled.p`
  color: #ccc;
  line-height: 1.6;
  font-size: 0.95rem;
`;

const SkillsList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1rem;
`;

const SkillPill = styled.span`
  background: rgba(0, 200, 255, 0.1);
  padding: 0.3rem 0.8rem;
  border-radius: 15px;
  font-size: 0.8rem;
  color: #00a8ff;
`;

export default function ExperiencePage() {
  const ref = useRef();
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const experiences = [
    {
      id: 1,
      date: '2023 - Present',
      title: 'Senior Full Stack Developer',
      subtitle: 'Tech Innovations Inc.',
      description: 'Leading development of AI-powered applications and cloud gaming platforms. Architecting scalable solutions using React, Three.js, and Unity integration.',
      icon: <Code />,
      skills: ['React', 'Three.js', 'Unity', 'AWS', 'AI/ML', 'Docker']
    },
    {
      id: 2,
      date: '2021 - 2023',
      title: 'AI & Game Developer',
      subtitle: 'NextGen Games Studio',
      description: 'Developed cutting-edge game AI systems and implemented Unity integrations for cross-platform deployment. Created real-time multiplayer systems.',
      icon: <Gamepad2 />,
      skills: ['Unity', 'C#', 'Photon', 'ML-Agents', 'WebGL', 'AR/VR']
    },
    {
      id: 3,
      date: '2019 - 2021',
      title: 'Cloud Solutions Architect',
      subtitle: 'CloudScale Technologies',
      description: 'Designed and implemented cloud infrastructure for scalable applications. Specialized in gaming backends and AI model deployment pipelines.',
      icon: <Cloud />,
      skills: ['AWS', 'Kubernetes', 'Node.js', 'Python', 'Terraform', 'CI/CD']
    },
    {
      id: 4,
      date: '2017 - 2019',
      title: 'Mobile App Developer',
      subtitle: 'AppCraft Studios',
      description: 'Built cross-platform mobile applications with React Native and Unity. Focused on gaming apps and AR experiences.',
      icon: <Smartphone />,
      skills: ['React Native', 'Unity', 'iOS', 'Android', 'ARCore', 'ARKit']
    },
    {
      id: 5,
      date: '2015 - 2017',
      title: 'Junior Developer',
      subtitle: 'CodeMasters Academy',
      description: 'Started career building web applications and learning game development fundamentals. Contributed to educational gaming platforms.',
      icon: <Rocket />,
      skills: ['JavaScript', 'Unity', 'HTML/CSS', 'PHP', 'MySQL']
    }
  ];

  const education = [
    {
      id: 1,
      date: '2011 - 2015',
      title: 'B.Tech Computer Science',
      subtitle: 'Indian Institute of Technology',
      description: 'Specialized in Artificial Intelligence and Computer Graphics. Published research on neural networks for game AI.',
      icon: <GraduationCap />,
      skills: ['AI/ML', 'Computer Graphics', 'Algorithms', 'Data Structures']
    }
  ];

  return (
    <Container ref={ref}>
      <SectionTitle>Experience & Education</SectionTitle>
      
      <TimelineContainer>
        {experiences.map((exp, index) => (
          <TimelineItem
            key={exp.id}
            index={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: index * 0.2 }}
          >
            <TimelineContent index={index}>
              <TimelineIcon>
                {exp.icon}
              </TimelineIcon>
              <TimelineDate>{exp.date}</TimelineDate>
              <TimelineTitle>{exp.title}</TimelineTitle>
              <TimelineSubtitle>{exp.subtitle}</TimelineSubtitle>
              <TimelineDescription>{exp.description}</TimelineDescription>
              <SkillsList>
                {exp.skills.map((skill, idx) => (
                  <SkillPill key={idx}>{skill}</SkillPill>
                ))}
              </SkillsList>
            </TimelineContent>
          </TimelineItem>
        ))}
      </TimelineContainer>

      <h3 style={{ 
        marginTop: '4rem', 
        marginBottom: '2rem', 
        fontSize: '2rem',
        background: 'linear-gradient(45deg, #ff00ff, #00ffaa)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        textAlign: 'center'
      }}>
        Education
      </h3>

      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        {education.map((edu, index) => (
          <motion.div
            key={edu.id}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: experiences.length * 0.2 + index * 0.2 }}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(0, 200, 255, 0.1)',
              borderRadius: '15px',
              padding: '2rem',
              marginBottom: '2rem'
            }}
          >
            <TimelineIcon style={{ margin: '0 auto 1rem' }}>
              {edu.icon}
            </TimelineIcon>
            <TimelineDate style={{ textAlign: 'center' }}>{edu.date}</TimelineDate>
            <TimelineTitle style={{ textAlign: 'center' }}>{edu.title}</TimelineTitle>
            <TimelineSubtitle style={{ textAlign: 'center' }}>{edu.subtitle}</TimelineSubtitle>
            <TimelineDescription style={{ textAlign: 'center', marginTop: '1rem' }}>
              {edu.description}
            </TimelineDescription>
            <SkillsList style={{ justifyContent: 'center', marginTop: '1rem' }}>
              {edu.skills.map((skill, idx) => (
                <SkillPill key={idx}>{skill}</SkillPill>
              ))}
            </SkillsList>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5, delay: (experiences.length + education.length) * 0.2 }}
        style={{
          textAlign: 'center',
          marginTop: '4rem',
          padding: '2rem',
          background: 'rgba(0, 200, 255, 0.05)',
          borderRadius: '15px',
          border: '1px solid rgba(0, 200, 255, 0.1)'
        }}
      >
        <h4 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#fff' }}>
          Always Learning, Always Building
        </h4>
        <p style={{ color: '#aaa', lineHeight: '1.6' }}>
          Continuously exploring new technologies and methodologies to create innovative solutions 
          at the intersection of AI, gaming, and web development.
        </p>
      </motion.div>
    </Container>
  );
}