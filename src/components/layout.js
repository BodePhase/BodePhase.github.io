import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import styled, { ThemeProvider } from 'styled-components';
import { Loader, Nav, Social, Email, Footer } from '@components';
import { usePrefersReducedMotion } from '@hooks';
import { GlobalStyle, theme } from '@styles';

const StyledContent = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  position: relative;
  z-index: 1;
`;

const StyledCyberBackground = styled.div`
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;

  .cyber-grid {
    position: absolute;
    inset: 0;
    background-image: linear-gradient(to right, rgba(46, 204, 113, 0.045) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(46, 204, 113, 0.045) 1px, transparent 1px),
      radial-gradient(circle, rgba(46, 204, 113, 0.14) 1px, transparent 1px);
    background-size: 56px 56px, 56px 56px, 28px 28px;
    background-position: center center;
    mask-image: linear-gradient(
      to bottom,
      transparent 0px,
      transparent 75px,
      rgba(0, 0, 0, 0.4) 140px,
      rgba(0, 0, 0, 1) 260px,
      rgba(0, 0, 0, 0.85) 85%,
      transparent 100%
    );
    -webkit-mask-image: linear-gradient(
      to bottom,
      transparent 0px,
      transparent 75px,
      rgba(0, 0, 0, 0.4) 140px,
      rgba(0, 0, 0, 1) 260px,
      rgba(0, 0, 0, 0.85) 85%,
      transparent 100%
    );
  }

  .cursor-spotlight {
    position: absolute;
    inset: 0;
    background: radial-gradient(
      600px circle at var(--mouse-x, 50vw) var(--mouse-y, 40vh),
      rgba(46, 204, 113, 0.075),
      rgba(26, 188, 156, 0.025) 40%,
      transparent 75%
    );
    transition: opacity 0.3s ease;

    @media (hover: none), (pointer: coarse) {
      display: none;
    }
  }

  .ambient-orb {
    position: absolute;
    border-radius: 50%;
    filter: blur(110px);
    opacity: 0.35;
    animation: floatOrb 18s ease-in-out infinite alternate;

    @media (prefers-reduced-motion: reduce) {
      animation: none;
    }

    @media (max-width: 768px) {
      filter: blur(65px);
      opacity: 0.24;
      animation: none;
    }
  }

  .orb-primary {
    width: 420px;
    height: 420px;
    @media (max-width: 768px) { width: 260px; height: 260px; }
    top: 12%;
    right: 8%;
    background: radial-gradient(circle, rgba(46, 204, 113, 0.16) 0%, transparent 70%);
  }

  .orb-secondary {
    width: 380px;
    height: 380px;
    @media (max-width: 768px) { width: 240px; height: 240px; }
    bottom: 10%;
    left: 6%;
    background: radial-gradient(circle, rgba(26, 188, 156, 0.12) 0%, transparent 70%);
    animation-delay: -9s;
  }

  @keyframes floatOrb {
    0% {
      transform: translate(0px, 0px) scale(1);
    }
    50% {
      transform: translate(-30px, 25px) scale(1.08);
    }
    100% {
      transform: translate(25px, -20px) scale(0.95);
    }
  }
`;

const Layout = ({ children, location }) => {
  const isHome = location.pathname === '/';
  const prefersReducedMotion = usePrefersReducedMotion();

  const [isLoading, setIsLoading] = useState(false);

  const handleFinishLoading = () => {
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem('mf_portfolio_booted', 'true');
    }
    setIsLoading(false);
  };

  const handleExternalLinks = () => {
    const allLinks = Array.from(document.querySelectorAll('a'));
    if (allLinks.length > 0) {
      allLinks.forEach(link => {
        if (link.host !== window.location.host) {
          link.setAttribute('rel', 'noopener noreferrer');
          link.setAttribute('target', '_blank');
        }
      });
    }
  };

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') {
      return;
    }
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!hasFinePointer) {
      return;
    }

    let rafId = null;
    const handleMouseMove = e => {
      if (rafId) {
        return;
      }
      rafId = window.requestAnimationFrame(() => {
        document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
        document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
        rafId = null;
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (isLoading) {
      return;
    }

    if (location.hash) {
      const id = location.hash.substring(1);
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          el.focus({ preventScroll: true });
        }
      }, 0);
    }

    handleExternalLinks();
  }, [isLoading, location.hash]);

  return (
    <>

      <div id="root">
        <ThemeProvider theme={theme}>
          <GlobalStyle />

          <a className="skip-to-content" href="#content">
            Skip to Content
          </a>

          <StyledCyberBackground aria-hidden="true">
            <div className="cyber-grid" />
            <div className="cursor-spotlight" />
            <div className="ambient-orb orb-primary" />
            <div className="ambient-orb orb-secondary" />
          </StyledCyberBackground>

          {isLoading && isHome ? (
            <Loader finishLoading={handleFinishLoading} />
          ) : (
            <StyledContent>
              <Nav isHome={isHome} />
              <Social isHome={isHome} />
              <Email isHome={isHome} />

              <div id="content">
                {children}
                <Footer />
              </div>
            </StyledContent>
          )}
        </ThemeProvider>
      </div>
    </>
  );
};

Layout.propTypes = {
  children: PropTypes.node.isRequired,
  location: PropTypes.object.isRequired,
};

export default Layout;
