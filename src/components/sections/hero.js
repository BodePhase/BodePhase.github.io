import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import styled, { keyframes } from 'styled-components';
import { usePrefersReducedMotion } from '@hooks';
import { email } from '@config';

const blink = keyframes`
  0%, 49% { opacity: 1; }
  50%, 100% { opacity: 0; }
`;

const StyledHeroSection = styled.section`
  ${({ theme }) => theme.mixins.flexCenter};
  flex-direction: column;
  align-items: flex-start;
  min-height: 100vh;
  min-height: 100svh;
  padding: var(--nav-height) 0 40px;
  position: relative;
  width: 100%;

  @media (max-width: 768px) {
    padding: calc(var(--nav-scroll-height) + env(safe-area-inset-top) + 18px) 0 64px;
  }

  .hero-content {
    position: relative;
    z-index: 2;
    width: 100%;
    max-width: 100%;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }

  .hero-title-box {
    padding: 0;
    width: 100%;
    max-width: 100%;
    container-type: inline-size;
  }

  h1 {
    margin: 0 0 14px 2px;
    color: var(--green);
    font-family: var(--font-mono);
    font-size: clamp(14.5px, 4.65cqw, 17.5px);
    font-weight: 500;
    letter-spacing: 0.05em;

    @media (max-width: 480px) {
      margin: 0 0 12px 2px;
    }
  }

  .pixel-name {
    font-family: var(--font-pixel);
    font-size: clamp(32px, 11.1vw, 98px);
    font-size: clamp(32px, 12.4cqw, 98px);
    color: var(--lightest-slate);
    text-shadow: 3px 3px 0px var(--dark-slate);
    line-height: 0.95;
    margin: 0;
    white-space: nowrap;
  }

  .hero-subtitle {
    margin: 12px 0 0 0;
    color: var(--slate);
    font-family: 'Space Grotesk', var(--font-sans);
    font-size: clamp(22px, 7.65vw, 75px);
    font-size: clamp(22px, 8.55cqw, 75px);
    line-height: 1.08;
    font-weight: 700;
    letter-spacing: -0.03em;
    white-space: nowrap;
  }

  .engineering-tagline {
    display: inline-flex;
    align-items: center;
    margin-top: clamp(20px, 5vw, 26px);
    padding: 7px 12px;
    border-left: 3px solid var(--green);
    background: linear-gradient(90deg, rgba(46, 204, 113, 0.12) 0%, rgba(46, 204, 113, 0.02) 100%);
    border-radius: 0 8px 8px 0;
    font-family: var(--font-mono);
    font-size: clamp(9.8px, 3.2cqw, 15px);
    font-weight: 500;
    color: var(--lightest-slate);
    letter-spacing: 0.06em;
    max-width: 100%;
    white-space: nowrap;
    backdrop-filter: blur(6px);

    @media (max-width: 480px) {
      display: flex;
      align-items: center;
      width: 100%;
      white-space: nowrap;
      line-height: 1.3;
      letter-spacing: 0.03em;
      padding: 7px 10px;
    }

    @media (max-width: 340px) {
      white-space: normal;
      align-items: flex-start;
    }

    .prompt-symbol {
      color: var(--green);
      font-weight: 700;
      margin-right: 8px;
      flex-shrink: 0;
      text-shadow: 0 0 8px var(--green-glow);
    }

    .typed-text {
      color: var(--light-slate);
    }

    .cursor-block {
      display: inline-block;
      margin-left: 3px;
      color: var(--green);
      animation: ${blink} 1s infinite;
    }
  }

  .hero-terminal {
    margin-top: clamp(28px, 6.8vw, 34px);
    width: 100%;
    max-width: 650px;
    background-color: rgba(22, 23, 22, 0.92);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border: 1px solid rgba(46, 204, 113, 0.32);
    border-radius: 12px;
    box-shadow: 0 20px 45px -15px rgba(0, 0, 0, 0.85);
    overflow: hidden;
    font-family: var(--font-mono);
    transition: border-color 0.25s ease, box-shadow 0.25s ease;

    &:focus-within {
      border-color: rgba(46, 204, 113, 0.7);
      box-shadow: 0 20px 45px -12px rgba(46, 204, 113, 0.2);
    }
  }

  .terminal-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 8px 14px;
    background-color: rgba(32, 34, 32, 0.95);
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    user-select: none;

    @media (max-width: 380px) {
      padding: 7px 10px;
    }

    .dots {
      display: flex;
      gap: 6px;
      flex-shrink: 0;
      span {
        width: 9px;
        height: 9px;
        border-radius: 50%;
        display: inline-block;
      }
      .close { background-color: #ff5f56; opacity: 0.85; }
      .minimize { background-color: #ffbd2e; opacity: 0.85; }
      .maximize { background-color: #27c93f; opacity: 0.85; }
    }

    .term-title {
      font-size: 11px;
      color: var(--slate);
      letter-spacing: 0.03em;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .term-badge {
      font-size: 10px;
      color: var(--green);
      background-color: rgba(46, 204, 113, 0.1);
      border: 1px solid rgba(46, 204, 113, 0.25);
      padding: 1px 7px;
      border-radius: 999px;
      white-space: nowrap;
      flex-shrink: 0;

      @media (max-width: 380px) {
        display: none;
      }
    }
  }

  .terminal-body {
    .host-short { display: none; }
    @media (max-width: 480px) {
      .host-full { display: none; }
      .host-short { display: inline; }
    }
    display: block;
    padding: 12px 14px;
    max-height: 220px;
    overflow-y: auto;
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
    font-size: clamp(12px, 2.2vw, 13.5px);
    line-height: 1.5;
    color: var(--light-slate);

    @media (max-width: 480px) {
      padding: 9px 12px 7px;
      max-height: 180px;
    }

    &::-webkit-scrollbar { width: 6px; }
    &::-webkit-scrollbar-thumb {
      background-color: var(--lightest-navy);
      border-radius: 4px;
    }
  }

  .term-welcome {
    color: var(--slate);
    font-size: clamp(12px, 3.1vw, 13px);
    margin-bottom: 10px;
    line-height: 1.4;

    span { color: var(--green); }
  }

  .history-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 8px;
  }

  .history-item {
    .cmd-echo {
      color: var(--lightest-slate);
      word-break: break-word;
      .user-host { color: var(--green); margin-right: 6px; }
    }
    .cmd-output {
      color: var(--slate);
      padding-left: 10px;
      border-left: 2px solid rgba(46, 204, 113, 0.35);
      margin-top: 3px;
      font-size: clamp(11.5px, 2.8vw, 13px);
      word-break: break-word;

      strong { color: var(--green); font-weight: 500; }
      a.term-link {
        color: var(--green);
        text-decoration: underline;
        text-underline-offset: 3px;
      }
    }
  }

  .neofetch-box {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 4px 0;

    @media (max-width: 400px) {
      flex-direction: column;
      align-items: flex-start;
      gap: 8px;
    }

    pre.ascii-art {
      margin: 0;
      color: var(--green);
      font-family: var(--font-mono);
      font-size: 9.5px;
      line-height: 1.15;
      text-shadow: 0 0 8px rgba(46, 204, 113, 0.25);
      user-select: none;
    }

    .sys-info {
      display: flex;
      flex-direction: column;
      gap: 2px;
      font-size: 11.5px;
      line-height: 1.4;

      .sys-header {
        color: var(--lightest-slate);
        font-weight: 600;
        border-bottom: 1px dashed rgba(255, 255, 255, 0.15);
        padding-bottom: 2px;
        margin-bottom: 2px;
      }

      .palette-dots {
        display: flex;
        gap: 6px;
        margin-top: 4px;
        span { width: 9px; height: 9px; border-radius: 3px; display: inline-block; }
      }
    }
  }

  .input-line {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 34px;
    cursor: text;

    .user-host {
      color: var(--green);
      font-weight: 600;
      white-space: nowrap;
      flex-shrink: 0;
      font-size: 13.5px;

      @media (max-width: 768px) {
        font-size: 15px;
      }

      .host-short { display: none; }

      @media (max-width: 480px) {
        .host-full { display: none; }
        .host-short { display: inline; }
      }
    }

    input {
      flex: 1;
      min-width: 0;
      background: transparent;
      border: none;
      color: var(--lightest-slate);
      font-family: var(--font-mono);
      font-size: 13.5px;
      line-height: 1.4;
      caret-color: var(--green);
      padding: 4px 0;

      /* 16px nativi su mobile senza transform: scale() per evitare zoom e disallineamento cursore iOS */
      @media (max-width: 768px) {
        font-size: 16px;
      }

      &::placeholder {
        color: var(--dark-slate);
        opacity: 0.9;
      }
    }
  }

  .terminal-quickbar-wrap {
    position: relative;
    padding: 0 14px;
    background-color: rgba(255, 255, 255, 0.02);
    border-top: 1px solid rgba(255, 255, 255, 0.05);

    @media (max-width: 480px) {
      padding: 0 12px;
    }

    &:after {
      content: "";
      position: absolute;
      top: 0;
      right: 12px;
      bottom: 0;
      width: 24px;
      background: linear-gradient(90deg, transparent 0%, rgba(22, 23, 22, 0.96) 100%);
      pointer-events: none;

      @media (min-width: 601px) {
        display: none;
      }
    }
  }

  .terminal-QuickBar {
    display: flex;
    align-items: center;
    flex-wrap: nowrap;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    gap: 6px;
    padding: 8px 22px 8px 0;
    scrollbar-width: none;

    &::-webkit-scrollbar { display: none; }

    @media (max-width: 480px) {
      padding: 7px 22px 7px 0;
      gap: 5px;
    }

    .quick-label {
      font-size: 11px;
      color: var(--slate);
      margin-right: 2px;
      white-space: nowrap;
      user-select: none;
      flex-shrink: 0;

      @media (max-width: 480px) {
        display: none;
      }
    }

    button.cmd-chip {
      flex-shrink: 0;
      min-height: 30px;
      padding: 4px 10px;
      border-radius: 7px;
      background-color: rgba(46, 204, 113, 0.07);
      border: 1px solid rgba(46, 204, 113, 0.24);
      color: var(--light-slate);
      font-family: var(--font-mono);
      font-size: 11.5px;
      white-space: nowrap;
      transition: var(--transition);

      @media (max-width: 768px) {
        min-height: 28px;
        padding: 3px 9px;
        font-size: 11px;
        border-radius: 6px;
      }

      &:active {
        background-color: var(--green-tint);
        border-color: var(--green);
        color: var(--green);
        transform: scale(0.96);
      }

      @media (hover: hover) and (pointer: fine) {
        &:hover {
          background-color: var(--green-tint);
          border-color: var(--green);
          color: var(--green);
          transform: translateY(-1px);
        }
      }

      &:focus-visible {
        border-color: var(--green);
        color: var(--green);
      }
    }
  }

  .resume-cta {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    min-height: 48px;
    margin-top: clamp(28px, 6.8vw, 34px);
    padding: clamp(13px, 3vw, 17px) clamp(20px, 4.2vw, 30px);
    font-family: var(--font-mono);
    font-size: clamp(14.5px, 3.6vw, 15.5px);
    font-weight: 600;
    letter-spacing: 0.03em;
    color: var(--green);
    background: linear-gradient(135deg, rgba(46, 204, 113, 0.14) 0%, rgba(30, 31, 30, 0.9) 100%);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(46, 204, 113, 0.65);
    border-radius: 10px;
    box-shadow: 0 10px 25px -10px rgba(0, 0, 0, 0.7);
    white-space: nowrap;
    transition: all 0.25s cubic-bezier(0.645, 0.045, 0.355, 1);

    @media (max-width: 768px) {
      display: flex;
      width: fit-content;
      max-width: 100%;
      min-height: 44px;
      margin-left: auto;
      margin-right: auto;
      padding: 11px 22px;
      font-size: 13px;
      gap: 8px;
    }

    .cta-arrow {
      display: inline-block;
      font-size: 1.15em;
      line-height: 1;
      transition: transform 0.25s ease;
    }

    &:active {
      transform: scale(0.98);
    }

    @media (hover: hover) and (pointer: fine) {
      &:hover {
        color: var(--lightest-slate);
        background: linear-gradient(
          135deg,
          rgba(46, 204, 113, 0.26) 0%,
          rgba(30, 31, 30, 0.95) 100%
        );
        border-color: var(--green);
        box-shadow: 0 12px 28px -6px var(--green-glow), 3px 3px 0 0 var(--green);
        transform: translate(-3px, -3px);

        .cta-arrow {
          transform: translate(3px, -3px);
          color: var(--green);
        }
      }
    }

    &:focus-visible {
      color: var(--lightest-slate);
      border-color: var(--green);
    }
  }
`;

const TAGLINE_STRING = 'COMPUTER AND SYSTEMS ENGINEERING STUDENT';
const QUICK_COMMANDS = ['help', 'neofetch', 'whoami', 'skills', 'chess', 'projects', 'clear'];
const ALL_COMMANDS = [
  'help',
  'neofetch',
  'whoami',
  'about',
  'skills',
  'stack',
  'chess',
  'projects',
  'ls',
  'github',
  'contact',
  'email',
  'resume',
  'cv',
  'sudo',
  'clear',
];

const ASCII_HEX = `   /\\
  /  \\
 | MF |
  \\  /
   \\/`;

const Hero = () => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const terminalBodyRef = useRef(null);

  const [typedTagline, setTypedTagline] = useState(prefersReducedMotion ? TAGLINE_STRING : '');
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState([]);
  const [cmdLog, setCmdLog] = useState([]);
  const [logIndex, setLogIndex] = useState(-1);

  useEffect(() => {
    if (prefersReducedMotion) {
      setTypedTagline(TAGLINE_STRING);
      return;
    }

    let currentIndex = 0;
    let intervalId = null;

    const startDelay = setTimeout(() => {
      intervalId = setInterval(() => {
        currentIndex += 1;
        setTypedTagline(TAGLINE_STRING.slice(0, currentIndex));
        if (currentIndex >= TAGLINE_STRING.length) {
          clearInterval(intervalId);
        }
      }, 55);
    }, 650);

    return () => {
      clearTimeout(startDelay);
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, [history]);

  const scrollToSection = id => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const executeCommand = rawCmd => {
    const trimmed = rawCmd.trim();
    const cmd = trimmed.toLowerCase();
    if (!cmd) {
      return;
    }

    setCmdLog(prev => [...prev, trimmed]);
    setLogIndex(-1);

    if (cmd === 'clear' || cmd === 'cls') {
      setHistory([]);
      return;
    }

    let response;
    switch (cmd) {
      case 'help':
        response = (
          <span>
            Commands: <strong>neofetch</strong>, <strong>whoami</strong>, <strong>skills</strong>,{' '}
            <strong>chess</strong>, <strong>projects</strong>, <strong>github</strong>,{' '}
            <strong>contact</strong>, <strong>resume</strong>, <strong>clear</strong>
          </span>
        );
        break;
      case 'neofetch':
        response = (
          <div className="neofetch-box">
            <pre className="ascii-art" aria-hidden="true">
              {ASCII_HEX}
            </pre>
            <div className="sys-info">
              <div className="sys-header">max@sapienza-roma</div>
              <div>
                <strong>OS:</strong> Linux WSL2 · Gatsby v5 / React 18
              </div>
              <div>
                <strong>Degree:</strong> Computer &amp; Automation Eng.
              </div>
              <div>
                <strong>Focus:</strong> Architecture, Cybersec &amp; AI
              </div>
              <div>
                <strong>Theme:</strong> Cyber-Glass Emerald (#2ecc71)
              </div>
              <div className="palette-dots" aria-hidden="true">
                <span style={{ background: '#141514', border: '1px solid #3a3d3a' }} />
                <span style={{ background: '#2ecc71' }} />
                <span style={{ background: '#1abc9c' }} />
                <span style={{ background: '#58a6ff' }} />
                <span style={{ background: '#f3f5f8' }} />
              </div>
            </div>
          </div>
        );
        break;
      case 'whoami':
      case 'about':
        response = (
          <span>
            <strong>Massimiliano Favetta</strong> — Computer &amp; Systems Engineering student at{' '}
            <strong>Sapienza University of Rome</strong>. Passionate about software architecture,
            cybersecurity, Linux, and chess.
          </span>
        );
        break;
      case 'skills':
      case 'stack':
        response = (
          <span>
            Core stack: <strong>PyTorch</strong> · <strong>TensorFlow</strong> ·{' '}
            <strong>MATLAB</strong> · <strong>Docker</strong> · <strong>Node.js</strong> ·{' '}
            <strong>AWS</strong> · <strong>React</strong> · <strong>Linux</strong>
          </span>
        );
        break;
      case 'chess':
        response = (
          <span>
            <strong>♟ Chess &amp; Algorithms:</strong> Creator of <strong>Torchfish</strong> (React
            &amp; Vite Lichess-style chess interface with real-time move history and captured piece
            tracking). Favorite response to 1.e4: <strong>Sicilian Defense (1...c5)</strong>.
          </span>
        );
        break;
      case 'github':
        response = (
          <span>
            GitHub Profile:{' '}
            <a
              href="https://github.com/BodePhase"
              target="_blank"
              rel="noopener noreferrer"
              className="term-link">
              github.com/BodePhase ↗
            </a>
          </span>
        );
        break;
      case 'projects':
      case 'ls':
        response = (
          <span>
            Featured: <strong>01. Torchfish</strong> · <strong>02. whodontfollowyou</strong> ·{' '}
            <strong>03. Exam Schedule</strong> — Scrolling to #projects...
          </span>
        );
        setTimeout(() => scrollToSection('projects'), 350);
        break;
      case 'contact':
      case 'email':
        response = (
          <span>
            Inbox: <strong>{email}</strong> — Scrolling to <strong>#contact</strong>...
          </span>
        );
        setTimeout(() => scrollToSection('contact'), 350);
        break;
      case 'resume':
      case 'cv':
        response = (
          <span>
            Opening <strong>/resume.pdf</strong> in a new tab...
          </span>
        );
        if (typeof window !== 'undefined') {
          window.open('/resume.pdf', '_blank', 'noopener,noreferrer');
        }
        break;
      case 'sudo':
      case 'hack':
        response = (
          <span>
            <strong>Permission denied:</strong> nice try! Everything here is already open-source.
          </span>
        );
        break;
      default:
        response = (
          <span>
            Command not found: <strong>{trimmed}</strong>. Type <strong>help</strong> for available
            commands.
          </span>
        );
    }

    setHistory(prev => [...prev, { cmd: trimmed, output: response }]);
  };

  const handleKeyDown = e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      executeCommand(inputVal);
      setInputVal('');
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const current = inputVal.trim().toLowerCase();
      if (!current) {
        return;
      }
      const match = ALL_COMMANDS.find(c => c.startsWith(current));
      if (match) {
        setInputVal(match);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdLog.length === 0) {
        return;
      }
      const nextIdx = logIndex === -1 ? cmdLog.length - 1 : Math.max(0, logIndex - 1);
      setLogIndex(nextIdx);
      setInputVal(cmdLog[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (logIndex === -1) {
        return;
      }
      if (logIndex + 1 >= cmdLog.length) {
        setLogIndex(-1);
        setInputVal('');
      } else {
        const nextIdx = logIndex + 1;
        setLogIndex(nextIdx);
        setInputVal(cmdLog[nextIdx]);
      }
    }
  };

  const one = <h1>Hi, my name is</h1>;
  const two = <h2 className="pixel-name">Massimiliano Favetta.</h2>;
  const three = <h3 className="hero-subtitle">I build things for the web.</h3>;
  const four = (
    <div className="engineering-tagline" aria-label={TAGLINE_STRING}>
      <span className="prompt-symbol">$</span>
      <span className="typed-text">
        {typedTagline}
        <span className="cursor-block" aria-hidden="true">
          █
        </span>
      </span>
    </div>
  );

  const titleItems = [one, two, three, four];

  const terminalWidget = (
    <div className="hero-terminal">
      <div className="terminal-header">
        <div className="dots" aria-hidden="true">
          <span className="close" />
          <span className="minimize" />
          <span className="maximize" />
        </div>
        <span className="term-title">max@sapienza: ~ (bash)</span>
        <span className="term-badge">interactive</span>
      </div>

      <div className="terminal-body" ref={terminalBodyRef}>
        <div className="term-welcome">
          <span>●</span> Type <span>neofetch</span>, <span>help</span> or tap below:
        </div>

        {history.length > 0 && (
          <div className="history-list" aria-live="polite">
            {history.map((item, idx) => (
              <div className="history-item" key={idx}>
                <div className="cmd-echo">
                  <span className="user-host">
                    <span className="host-full">guest@max:~$</span>
                    <span className="host-short" aria-hidden="true">max:~$</span>
                  </span>
                  <span>{item.cmd}</span>
                </div>
                <div className="cmd-output">{item.output}</div>
              </div>
            ))}
          </div>
        )}

        <label htmlFor="terminal-cmd-input" className="input-line">
          <span className="user-host">
            <span className="host-full">guest@max:~$</span>
            <span className="host-short" aria-hidden="true">
              max:~$
            </span>
          </span>
          <input
            id="terminal-cmd-input"
            type="text"
            value={inputVal}
            onChange={e => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="help, neofetch..."
            aria-label="Terminal command input"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="send"
            inputMode="text"
          />
        </label>
      </div>

      <div className="terminal-quickbar-wrap">
        <div className="terminal-QuickBar">
          <span className="quick-label">Run:</span>
          {QUICK_COMMANDS.map(cmd => (
            <button
              key={cmd}
              type="button"
              className="cmd-chip"
              onClick={() => executeCommand(cmd)}>
              {cmd}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const resumeButton = (
    <a className="resume-cta" href="/resume.pdf" target="_blank" rel="noreferrer">
      <span>Check out my Resume!</span>
      <span className="cta-arrow" aria-hidden="true">
        ↗
      </span>
    </a>
  );

  return (
    <StyledHeroSection>
      <div className="hero-content">
        <div className="hero-title-box">
          {prefersReducedMotion ? (
            <>
              {titleItems.map((item, i) => (
                <div key={i}>{item}</div>
              ))}
            </>
          ) : (
            titleItems.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 1, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.35,
                  delay: i * 0.05,
                  ease: [0.645, 0.045, 0.355, 1],
                }}>
                {item}
              </motion.div>
            ))
          )}
        </div>

        {prefersReducedMotion ? (
          <>
            {terminalWidget}
            <div style={{ width: '100%' }}>{resumeButton}</div>
          </>
        ) : (
          <>
            <motion.div
              style={{ width: '100%' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: 0.2,
                ease: [0.645, 0.045, 0.355, 1],
              }}>
              {terminalWidget}
            </motion.div>

            <motion.div
              style={{ width: '100%' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: 0.28,
                ease: [0.645, 0.045, 0.355, 1],
              }}>
              {resumeButton}
            </motion.div>
          </>
        )}
      </div>
    </StyledHeroSection>
  );
};

export default Hero;
