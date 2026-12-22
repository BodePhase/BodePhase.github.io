import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styled, { keyframes } from 'styled-components';
import { email } from '@config';
import { usePrefersReducedMotion } from '@hooks';

const pulse = keyframes`
  0% {
    transform: scale(1);
    opacity: 0.85;
  }
  70% {
    transform: scale(2.4);
    opacity: 0;
  }
  100% {
    transform: scale(2.4);
    opacity: 0;
  }
`;

const StyledContactSection = styled(motion.section)`
  max-width: 680px;
  margin: 0 auto 20px;
  padding-bottom: 50px;

  @media (max-width: 768px) {
    margin: 0 auto 20px;
    padding-bottom: 24px;
  }

  .contact-card {
    position: relative;
    max-width: 680px;
    margin: 0 auto;
    padding: clamp(28px, 6vw, 52px) clamp(16px, 5vw, 48px);
    border-radius: 16px;
    background: radial-gradient(
        circle at 50% 0%,
        rgba(46, 204, 113, 0.11) 0%,
        rgba(36, 38, 36, 0.96) 65%
      ),
      var(--navy);
    border: 1px solid rgba(46, 204, 113, 0.22);
    box-shadow: 0 25px 50px -15px rgba(0, 0, 0, 0.85);
    text-align: center;
    overflow: hidden;
    transition: border-color 0.25s ease;

    @media (hover: hover) and (pointer: fine) {
      &:hover {
        border-color: rgba(46, 204, 113, 0.4);
      }
    }
  }

  .status-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    max-width: 100%;
    padding: 6px 14px;
    margin-bottom: 20px;
    border-radius: 999px;
    background-color: rgba(46, 204, 113, 0.08);
    border: 1px solid rgba(46, 204, 113, 0.25);
    font-family: var(--font-mono);
    font-size: clamp(11px, 3vw, 12px);
    color: var(--lightest-slate);
    letter-spacing: 0.02em;

    .status-dot {
      position: relative;
      flex-shrink: 0;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background-color: var(--green);

      &:after {
        content: '';
        position: absolute;
        inset: 0;
        border-radius: 50%;
        background-color: var(--green);
        animation: ${pulse} 2s infinite;
        will-change: transform, opacity;

        @media (prefers-reduced-motion: reduce) {
          animation: none;
        }
      }
    }
  }

  .title {
    font-family: 'Space Grotesk', var(--font-sans);
    font-size: clamp(30px, 7.5vw, 54px);
    font-weight: 700;
    color: var(--lightest-slate);
    margin: 0 0 16px;
    letter-spacing: -0.02em;
  }

  .description {
    max-width: 500px;
    margin: 0 auto;
    color: var(--light-slate);
    font-size: clamp(15px, 3.8vw, 17px);
    line-height: 1.65;
    text-wrap: balance;
  }

  .actions-wrapper {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 12px;
    margin-top: 32px;

    @media (max-width: 520px) {
      flex-direction: column;
      width: 100%;
    }
  }

  .email-link {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    min-height: 48px;
    padding: 13px 26px;
    font-family: var(--font-mono);
    font-size: var(--fz-sm);
    font-weight: 500;
    color: var(--green);
    background: linear-gradient(135deg, rgba(46, 204, 113, 0.16) 0%, rgba(30, 31, 30, 0.98) 100%),
      var(--navy);
    border: 1px solid rgba(46, 204, 113, 0.7);
    border-radius: 10px;
    transition: var(--transition);

    @media (max-width: 520px) {
      width: 100%;
    }

    .arrow {
      font-size: 1.15em;
      line-height: 1;
      transition: transform 0.25s ease;
    }

    &:active {
      transform: scale(0.98);
    }

    @media (hover: hover) and (pointer: fine) {
      &:hover {
        color: var(--white);
        background: linear-gradient(
            135deg,
            rgba(46, 204, 113, 0.28) 0%,
            rgba(30, 31, 30, 0.98) 100%
          ),
          var(--navy);
        border-color: var(--green);
        box-shadow: 0 10px 25px -6px var(--green-glow), 3px 3px 0 0 var(--green);
        transform: translate(-3px, -3px);

        .arrow {
          transform: translate(3px, -3px);
          color: var(--green);
        }
      }
    }

    &:focus-visible {
      color: var(--white);
      border-color: var(--green);
    }
  }

  .copy-terminal-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 48px;
    max-width: 100%;
    padding: 12px 16px;
    font-family: var(--font-mono);
    font-size: clamp(11px, 3.2vw, 13px);
    color: var(--light-slate);
    background-color: var(--dark-navy);
    border: 1px solid var(--glass-border);
    border-radius: 10px;
    transition: var(--transition);

    @media (max-width: 520px) {
      width: 100%;
    }

    .copy-text {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .prompt {
      color: var(--green);
      font-weight: 600;
    }

    &:active {
      transform: scale(0.98);
      border-color: rgba(46, 204, 113, 0.55);
    }

    @media (hover: hover) and (pointer: fine) {
      &:hover {
        color: var(--lightest-slate);
        border-color: rgba(46, 204, 113, 0.45);
        background-color: var(--light-navy);
        transform: translateY(-2px);
      }
    }
  }
`;

const Contact = () => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const ta = document.createElement('textarea');
        ta.value = email;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <StyledContactSection
      id="contact"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, ease: [0.645, 0.045, 0.355, 1] }}>
      <h2 className="numbered-heading">What’s Next?</h2>

      <div className="contact-card">
        <div className="status-badge">
          <span className="status-dot" aria-hidden="true" />
          <span>Available for new opportunities</span>
        </div>

        <h3 className="title">Get In Touch</h3>

        <p className="description">
          I’m currently open to new engineering opportunities, collaborations, or technical
          projects. Whether you have a question or just want to say hi, my inbox is always open!
        </p>

        <div className="actions-wrapper">
          <a className="email-link" href={`mailto:${email}`}>
            <span>Say Hello</span>
            <span className="arrow" aria-hidden="true">
              ↗
            </span>
          </a>

          <button
            type="button"
            className="copy-terminal-btn"
            onClick={handleCopyEmail}
            aria-label="Copy email address to clipboard">
            <AnimatePresence mode="wait" initial={false}>
              {copied ? (
                <motion.span
                  key="copied"
                  className="copy-text"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.15 }}
                  style={{ color: 'var(--green)', fontWeight: 500 }}>
                  ✓ Copied to clipboard!
                </motion.span>
              ) : (
                <motion.span
                  key="copy"
                  className="copy-text"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.15 }}>
                  <span className="prompt">$</span> copy {email}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>
    </StyledContactSection>
  );
};

export default Contact;
