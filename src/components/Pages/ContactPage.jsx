import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';
import { motion, useAnimation, useInView } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Github, 
  Send, 
  Twitter,
  MessageSquare,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

const ContactContainer = styled.div`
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
    background: var(--color-primary);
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
  background: radial-gradient(circle at 50% 50%, rgba(76, 201, 240, 0.1) 0%, transparent 50%);
  z-index: -1;
`;

const HeroTitle = styled(motion.h1)`
  font-size: clamp(2.5rem, 8vw, 4rem);
  background: linear-gradient(45deg, var(--color-primary), var(--color-secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 1.5rem;
  text-align: center;
  font-weight: 800;
`;

const HeroSubtitle = styled(motion.p)`
  font-size: clamp(1.2rem, 4vw, 1.8rem);
  color: var(--color-gray);
  text-align: center;
  max-width: 800px;
  line-height: 1.6;
  margin-bottom: 3rem;
`;

const ContactSection = styled.section`
  padding: 6rem 2rem;
  max-width: 1400px;
  margin: 0 auto;
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 4rem;
  background: linear-gradient(45deg, var(--color-primary), var(--color-secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-align: center;
`;

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: 4rem;
  align-items: start;
  
  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
`;

const InfoColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3rem;
`;

const ContactInfo = styled(motion.div)`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 2.5rem;
`;

const InfoTitle = styled.h3`
  font-size: 1.8rem;
  color: var(--color-light);
  margin-bottom: 2rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  
  svg {
    width: 28px;
    height: 28px;
    color: var(--color-primary);
  }
`;

const InfoItems = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const InfoItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 1.5rem;
  padding: 1rem;
  border-radius: 12px;
  transition: all 0.3s ease;
  cursor: pointer;
  
  &:hover {
    background: rgba(255, 255, 255, 0.05);
    transform: translateX(5px);
  }
  
  .info-icon {
    width: 48px;
    height: 48px;
    border-radius: 12px;
    background: linear-gradient(45deg, rgba(76, 201, 240, 0.1), rgba(67, 97, 238, 0.1));
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    
    svg {
      width: 24px;
      height: 24px;
      color: var(--color-primary);
    }
  }
  
  .info-content {
    flex: 1;
    
    h4 {
      font-size: 1.2rem;
      color: var(--color-light);
      margin-bottom: 0.3rem;
      font-weight: 600;
    }
    
    p {
      color: var(--color-gray);
      line-height: 1.6;
      font-size: 1rem;
    }
    
    a {
      color: var(--color-primary);
      text-decoration: none;
      transition: color 0.3s ease;
      
      &:hover {
        color: var(--color-accent);
      }
    }
  }
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
  flex-wrap: wrap;
`;

const SocialLink = styled(motion.a)`
  width: 50px;
  height: 50px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.05);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  
  svg {
    width: 24px;
    height: 24px;
    color: var(--color-gray);
    transition: all 0.3s ease;
  }
  
  &:hover {
    background: rgba(76, 201, 240, 0.1);
    transform: translateY(-3px);
    
    svg {
      color: var(--color-primary);
    }
  }
`;

const FormColumn = styled.div`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 2.5rem;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.8rem;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
`;

const FormLabel = styled.label`
  color: var(--color-light);
  font-weight: 500;
  font-size: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  span {
    color: var(--color-danger);
  }
`;

const FormInput = styled.input`
  padding: 1rem 1.2rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  color: var(--color-light);
  font-size: 1rem;
  transition: all 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: var(--color-primary);
    background: rgba(76, 201, 240, 0.05);
    box-shadow: 0 0 0 3px rgba(76, 201, 240, 0.1);
  }
  
  &::placeholder {
    color: var(--color-gray);
  }
`;

const FormTextarea = styled.textarea`
  padding: 1rem 1.2rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  color: var(--color-light);
  font-size: 1rem;
  min-height: 150px;
  resize: vertical;
  transition: all 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: var(--color-primary);
    background: rgba(76, 201, 240, 0.05);
    box-shadow: 0 0 0 3px rgba(76, 201, 240, 0.1);
  }
  
  &::placeholder {
    color: var(--color-gray);
  }
`;

const SubmitButton = styled(motion.button)`
  background: linear-gradient(45deg, var(--color-primary), var(--color-secondary));
  color: white;
  border: none;
  padding: 1.2rem 2rem;
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.8rem;
  transition: all 0.3s ease;
  margin-top: 1rem;
  
  &:hover:not(:disabled) {
    transform: translateY(-3px);
    box-shadow: 0 10px 30px rgba(76, 201, 240, 0.3);
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  
  svg {
    width: 20px;
    height: 20px;
  }
`;

const StatusMessage = styled(motion.div)`
  padding: 1.2rem;
  border-radius: 12px;
  text-align: center;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.8rem;
  margin-top: 1rem;
  
  &.success {
    background: rgba(0, 255, 170, 0.1);
    border: 1px solid rgba(0, 255, 170, 0.3);
    color: var(--color-success);
  }
  
  &.error {
    background: rgba(255, 71, 87, 0.1);
    border: 1px solid rgba(255, 71, 87, 0.3);
    color: var(--color-danger);
  }
  
  &.info {
    background: rgba(76, 201, 240, 0.1);
    border: 1px solid rgba(76, 201, 240, 0.3);
    color: var(--color-primary);
  }
  
  svg {
    width: 20px;
    height: 20px;
  }
`;

const ResponseTime = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  margin-top: 2rem;
  color: var(--color-gray);
  font-size: 0.95rem;
  
  svg {
    width: 20px;
    height: 20px;
    color: var(--color-primary);
  }
`;

const AvailabilitySection = styled.section`
  padding: 6rem 2rem;
  background: rgba(0, 0, 0, 0.3);
  max-width: 1200px;
  margin: 0 auto;
`;

const AvailabilityGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
`;

const AvailabilityCard = styled(motion.div)`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 2rem;
  text-align: center;
  
  h3 {
    font-size: 1.5rem;
    color: var(--color-light);
    margin-bottom: 1rem;
    font-weight: 600;
  }
  
  p {
    color: var(--color-gray);
    line-height: 1.6;
    font-size: 1rem;
  }
  
  .time-zone {
    color: var(--color-primary);
    font-weight: 500;
    margin-top: 1rem;
  }
`;

const CTASection = styled.section`
  padding: 8rem 2rem;
  text-align: center;
  background: linear-gradient(180deg, transparent, rgba(76, 201, 240, 0.1));
`;

const CTAButton = styled(motion.a)`
  display: inline-flex;
  align-items: center;
  gap: 0.8rem;
  padding: 1.2rem 2.5rem;
  background: linear-gradient(45deg, var(--color-primary), var(--color-secondary));
  color: white;
  border-radius: 50px;
  font-weight: 600;
  text-decoration: none;
  font-size: 1.1rem;
  cursor: pointer;
  margin-top: 2rem;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 40px rgba(76, 201, 240, 0.3);
  }
`;

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);
  const formRef = useRef();

  const sectionRef = useRef();
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    // Validate form
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({
        type: 'error',
        message: 'Please fill in all required fields',
        icon: <AlertCircle />
      });
      setIsSubmitting(false);
      return;
    }

    // Simulate API call
    setTimeout(() => {
      setStatus({
        type: 'success',
        message: 'Message sent successfully! I\'ll get back to you within 24 hours.',
        icon: <CheckCircle />
      });
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      setIsSubmitting(false);
      
      // Clear success message after 5 seconds
      setTimeout(() => {
        setStatus(null);
      }, 5000);
    }, 2000);
  };

  const contactInfo = [
    {
      icon: <Mail />,
      title: 'Email',
      content: 'hello@sourav.dev',
      link: 'mailto:hello@sourav.dev'
    },
    {
      icon: <Phone />,
      title: 'Phone',
      content: '+91 98765 43210',
      link: 'tel:+919876543210'
    },
    {
      icon: <MapPin />,
      title: 'Location',
      content: 'Kolkata, India • Available Worldwide',
      description: 'Open to remote opportunities globally'
    }
  ];

  const availability = [
    {
      title: 'Response Time',
      description: 'I typically respond within 24 hours',
      icon: <Clock />
    },
    {
      title: 'Availability',
      description: 'Available for freelance projects and full-time opportunities',
      icon: <MessageSquare />
    },
    {
      title: 'Time Zone',
      description: 'IST (UTC+5:30) • Flexible with global teams',
      icon: <MapPin />
    }
  ];

  const socialLinks = [
    { icon: <Linkedin />, url: 'https://linkedin.com/in/sourav', label: 'LinkedIn' },
    { icon: <Github />, url: 'https://github.com/sourav', label: 'GitHub' },
    { icon: <Twitter />, url: 'https://twitter.com/sourav', label: 'Twitter' }
  ];

  return (
    <ContactContainer>
      <HeroSection>
        <HeroBackground />
        <HeroTitle
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Get In Touch
        </HeroTitle>
        
        <HeroSubtitle
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Let's collaborate on your next big idea. I'm always open to discussing new opportunities.
        </HeroSubtitle>
      </HeroSection>

      <ContactSection ref={sectionRef}>
        <SectionTitle>Contact Information</SectionTitle>
        
        <ContactGrid>
          <InfoColumn>
            <ContactInfo
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5 }}
            >
              <InfoTitle>
                <MessageSquare />
                Contact Details
              </InfoTitle>
              
              <InfoItems>
                {contactInfo.map((info, index) => (
                  <InfoItem
                    key={index}
                    as={info.link ? 'a' : 'div'}
                    href={info.link}
                    target={info.link ? '_blank' : undefined}
                    rel={info.link ? 'noopener noreferrer' : undefined}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="info-icon">
                      {info.icon}
                    </div>
                    <div className="info-content">
                      <h4>{info.title}</h4>
                      <p>{info.link ? (
                        <a href={info.link}>{info.content}</a>
                      ) : info.content}</p>
                      {info.description && (
                        <p style={{ fontSize: '0.9rem', color: 'var(--color-gray)' }}>
                          {info.description}
                        </p>
                      )}
                    </div>
                  </InfoItem>
                ))}
              </InfoItems>
              
              <SocialLinks>
                {socialLinks.map((social, index) => (
                  <SocialLink
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label={social.label}
                  >
                    {social.icon}
                  </SocialLink>
                ))}
              </SocialLinks>
            </ContactInfo>

            <ResponseTime>
              <Clock />
              <div>
                <strong>Typical response time:</strong> Within 24 hours
              </div>
            </ResponseTime>
          </InfoColumn>

          <FormColumn
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Form ref={formRef} onSubmit={handleSubmit}>
              <FormGroup>
                <FormLabel>
                  Full Name <span>*</span>
                </FormLabel>
                <FormInput
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter your name"
                  required
                />
              </FormGroup>

              <FormGroup>
                <FormLabel>
                  Email Address <span>*</span>
                </FormLabel>
                <FormInput
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Enter your email"
                  required
                />
              </FormGroup>

              <FormGroup>
                <FormLabel>
                  Subject
                </FormLabel>
                <FormInput
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="What is this regarding?"
                />
              </FormGroup>

              <FormGroup>
                <FormLabel>
                  Message <span>*</span>
                </FormLabel>
                <FormTextarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell me about your project or inquiry..."
                  required
                  rows={6}
                />
              </FormGroup>

              <SubmitButton
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isSubmitting ? (
                  'Sending...'
                ) : (
                  <>
                    Send Message
                    <Send />
                  </>
                )}
              </SubmitButton>

              {status && (
                <StatusMessage
                  key={status.type}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={status.type}
                >
                  {status.icon}
                  {status.message}
                </StatusMessage>
              )}
            </Form>
          </FormColumn>
        </ContactGrid>
      </ContactSection>

      <AvailabilitySection>
        <SectionTitle>Availability</SectionTitle>
        <AvailabilityGrid>
          {availability.map((item, index) => (
            <AvailabilityCard
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              {item.icon}
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              {item.timeZone && (
                <p className="time-zone">{item.timeZone}</p>
              )}
            </AvailabilityCard>
          ))}
        </AvailabilityGrid>
      </AvailabilitySection>

      <CTASection>
        <SectionTitle>Ready to Start Your Project?</SectionTitle>
        <HeroSubtitle style={{ marginBottom: '2rem' }}>
          Whether you need a consultation, have a project in mind, or just want to connect,
          I'd love to hear from you.
        </HeroSubtitle>
        <CTAButton
          href="mailto:hello@sourav.dev"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Send an Email
          <Mail />
        </CTAButton>
      </CTASection>
    </ContactContainer>
  );
}