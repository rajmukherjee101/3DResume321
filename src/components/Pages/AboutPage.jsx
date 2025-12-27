import React, { useRef } from 'react';
import styled from 'styled-components';
import { motion, useInView } from 'framer-motion';
import { User, Target, Heart, Globe, Award, Code, Users } from 'lucide-react';

const AboutContainer = styled.div`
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
  background: radial-gradient(circle at 30% 50%, rgba(0, 168, 255, 0.1) 0%, transparent 50%),
              radial-gradient(circle at 70% 50%, rgba(0, 255, 170, 0.1) 0%, transparent 50%);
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

const ContentSection = styled.section`
  padding: 6rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 3rem;
  background: linear-gradient(45deg, #00a8ff, #00ffaa);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-align: center;
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: start;
  
  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
`;

const Column = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const Paragraph = styled.p`
  color: #ccc;
  line-height: 1.8;
  font-size: 1.1rem;
  
  strong {
    color: #00ffaa;
    font-weight: 600;
  }
`;

const Highlight = styled.span`
  color: #00ffaa;
  font-weight: 600;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
  margin-top: 3rem;
`;

const StatCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(0, 200, 255, 0.1);
  border-radius: 15px;
  padding: 2rem;
  text-align: center;
  
  h3 {
    font-size: 2.5rem;
    color: #00ffaa;
    margin-bottom: 0.5rem;
    font-weight: 700;
  }
  
  p {
    color: #aaa;
    font-size: 0.95rem;
  }
`;

const ValuesSection = styled.section`
  padding: 6rem 2rem;
  background: rgba(0, 0, 0, 0.5);
`;

const ValuesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const ValueCard = styled(motion.div)`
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

const ValueHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
  
  svg {
    width: 32px;
    height: 32px;
    color: #00a8ff;
  }
  
  h3 {
    font-size: 1.5rem;
    font-weight: 600;
    color: white;
  }
`;

const ValueContent = styled.p`
  color: #aaa;
  line-height: 1.7;
  font-size: 1rem;
`;

const InterestsSection = styled.section`
  padding: 6rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const InterestsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
`;

const InterestCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 15px;
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(0, 200, 255, 0.1);
    transform: translateY(-5px);
  }
  
  svg {
    width: 24px;
    height: 24px;
    color: #00a8ff;
  }
  
  span {
    color: white;
    font-weight: 500;
    font-size: 1.1rem;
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

export default function AboutPage() {
  const sectionRefs = {
    story: useRef(),
    values: useRef(),
    interests: useRef()
  };

  const isInView = {
    story: useInView(sectionRefs.story, { once: true, amount: 0.3 }),
    values: useInView(sectionRefs.values, { once: true, amount: 0.3 }),
    interests: useInView(sectionRefs.interests, { once: true, amount: 0.3 })
  };

  const values = [
    {
      icon: <Target />,
      title: 'Mission-Driven Development',
      description: 'Every project starts with understanding the "why" before the "how". I focus on creating solutions that solve real problems and deliver tangible value to users and businesses.'
    },
    {
      icon: <Heart />,
      title: 'Passion for Innovation',
      description: 'Constantly exploring emerging technologies and pushing boundaries to create unique experiences that stand out in the digital landscape.'
    },
    {
      icon: <Globe />,
      title: 'Global Perspective',
      description: 'Working with clients and teams worldwide has given me a diverse perspective on technology and its applications across different cultures and industries.'
    },
    {
      icon: <Users />,
      title: 'Collaborative Spirit',
      description: 'Believing that the best solutions come from diverse perspectives and collaborative efforts between designers, developers, and stakeholders.'
    }
  ];

  const interests = [
    { icon: <Code />, label: 'AI Research' },
    { icon: <Award />, label: 'Game Design' },
    { icon: <Users />, label: 'Open Source' },
    { icon: <Globe />, label: '3D Modeling' },
    { icon: <Heart />, label: 'Creative Coding' },
    { icon: <Target />, label: 'Tech Evangelism' }
  ];

  const stats = [
    { number: '50+', label: 'Projects Completed' },
    { number: '8+', label: 'Years Experience' },
    { number: '30+', label: 'Happy Clients' },
    { number: '15+', label: 'Technologies Mastered' }
  ];

  return (
    <AboutContainer>
      <HeroSection>
        <HeroBackground />
        <HeroTitle
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          About Me
        </HeroTitle>
        
        <HeroSubtitle
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Passionate developer creating innovative solutions at the intersection of technology and creativity
        </HeroSubtitle>
      </HeroSection>

      <ContentSection ref={sectionRefs.story}>
        <SectionTitle>My Story</SectionTitle>
        <ContentGrid>
          <Column>
            <Paragraph>
              I'm <Highlight>Sourav Mukherjee</Highlight>, a passionate full-stack developer and AI enthusiast 
              with over 8 years of experience creating innovative digital solutions. My journey began 
              with game development and has evolved to encompass AI, cloud computing, and cutting-edge web technologies.
            </Paragraph>
            
            <Paragraph>
              I specialize in building <Highlight>scalable applications</Highlight> that combine the power of 
              artificial intelligence with immersive user experiences. My expertise spans across Unity game 
              development, machine learning model deployment, and full-stack web development.
            </Paragraph>
          </Column>
          
          <Column>
            <Paragraph>
              What drives me is the opportunity to solve complex problems and create meaningful impact 
              through technology. I believe in continuous learning and staying at the forefront of 
              technological advancements.
            </Paragraph>
            
            <Paragraph>
              When I'm not coding, you can find me experimenting with new AI models, contributing to 
              open-source projects, or exploring the latest in VR/AR technology. I'm always excited 
              about pushing boundaries and exploring what's possible with code.
            </Paragraph>
            
            <StatsGrid>
              {stats.map((stat, index) => (
                <StatCard
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView.story ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <h3>{stat.number}</h3>
                  <p>{stat.label}</p>
                </StatCard>
              ))}
            </StatsGrid>
          </Column>
        </ContentGrid>
      </ContentSection>

      <ValuesSection ref={sectionRefs.values}>
        <SectionTitle>My Values</SectionTitle>
        <ValuesGrid>
          {values.map((value, index) => (
            <ValueCard
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView.values ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <ValueHeader>
                {value.icon}
                <h3>{value.title}</h3>
              </ValueHeader>
              <ValueContent>{value.description}</ValueContent>
            </ValueCard>
          ))}
        </ValuesGrid>
      </ValuesSection>

      <InterestsSection ref={sectionRefs.interests}>
        <SectionTitle>Personal Interests</SectionTitle>
        <InterestsGrid>
          {interests.map((interest, index) => (
            <InterestCard
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView.interests ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              whileHover={{ scale: 1.05 }}
            >
              {interest.icon}
              <span>{interest.label}</span>
            </InterestCard>
          ))}
        </InterestsGrid>
      </InterestsSection>

      <CTASection>
        <SectionTitle>Let's Work Together</SectionTitle>
        <Paragraph style={{ maxWidth: '600px', margin: '0 auto 2rem' }}>
          Interested in collaborating on a project or just want to chat about technology?
          I'm always open to discussing new opportunities and ideas.
        </Paragraph>
        <CTAButton
          href="#contact"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Get In Touch
        </CTAButton>
      </CTASection>
    </AboutContainer>
  );
}