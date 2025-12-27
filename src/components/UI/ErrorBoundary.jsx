import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { AlertTriangle, RefreshCw } from 'lucide-react';

const ErrorContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.95);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10000;
  padding: 2rem;
`;

const ErrorContent = styled(motion.div)`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 100, 100, 0.3);
  border-radius: 20px;
  padding: 3rem;
  max-width: 500px;
  text-align: center;
`;

const ErrorIcon = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: rgba(255, 100, 100, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 2rem;
  
  svg {
    width: 40px;
    height: 40px;
    color: #ff6464;
  }
`;

const ErrorTitle = styled.h2`
  font-size: 2rem;
  margin-bottom: 1rem;
  color: #ff6464;
`;

const ErrorMessage = styled.p`
  color: #aaa;
  line-height: 1.6;
  margin-bottom: 2rem;
`;

const ErrorCode = styled.code`
  display: block;
  background: rgba(0, 0, 0, 0.5);
  padding: 1rem;
  border-radius: 8px;
  font-family: 'Courier New', monospace;
  color: #ffaa00;
  margin-bottom: 2rem;
  font-size: 0.9rem;
  text-align: left;
  overflow-x: auto;
`;

const RetryButton = styled(motion.button)`
  background: linear-gradient(45deg, #00a8ff, #00ffaa);
  color: #000;
  border: none;
  padding: 1rem 2rem;
  border-radius: 50px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0 auto;
  
  svg {
    width: 20px;
    height: 20px;
  }
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(0, 200, 255, 0.4);
  }
`;

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { 
      hasError: false,
      error: null,
      errorInfo: null
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({
      error: error,
      errorInfo: errorInfo
    });
    
    // Log error to analytics service
    console.error('Portfolio Error:', error, errorInfo);
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <ErrorContainer>
          <ErrorContent
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <ErrorIcon>
              <AlertTriangle />
            </ErrorIcon>
            
            <ErrorTitle>Something went wrong</ErrorTitle>
            <ErrorMessage>
              The portfolio encountered an error. This is likely due to browser 
              compatibility issues with Web Audio API or 3D rendering.
            </ErrorMessage>
            
            {this.state.error && (
              <ErrorCode>
                Error: {this.state.error.toString()}
                {this.state.errorInfo && (
                  <>
                    <br /><br />
                    Component Stack:
                    <br />
                    {this.state.errorInfo.componentStack}
                  </>
                )}
              </ErrorCode>
            )}
            
            <RetryButton
              onClick={this.handleRetry}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <RefreshCw />
              Reload Portfolio
            </RetryButton>
          </ErrorContent>
        </ErrorContainer>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;