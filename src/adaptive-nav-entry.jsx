import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, useReducedMotion } from 'motion/react';
import './adaptive-nav.css';

const sections = [
  { label: 'Home', id: 'top' },
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'expertise' },
  { label: 'Tech stack', id: 'tech-stack' },
  { label: 'Work', id: 'work' },
  { label: 'Contact', id: 'contact' }
];

function AdaptiveNavigation() {
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState('top');
  const navRef = useRef(null);
  const buttonRef = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const header = document.querySelector('.header');
      const show = Boolean(header && header.getBoundingClientRect().bottom <= 0);
      setVisible(show);
      if (!show) setExpanded(false);
      let current = 'top';
      for (const section of sections.slice(1)) {
        const element = document.getElementById(section.id);
        if (element && element.getBoundingClientRect().top <= window.innerHeight * 0.4) current = section.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('portfolio:intro-complete', onScroll);
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('portfolio:intro-complete', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!expanded) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setExpanded(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [expanded]);

  return (
    <motion.div
      className="adaptive-nav-position"
      initial={false}
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : -100 }}
      transition={reduced ? { duration: 0 } : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      inert={!visible}
      aria-hidden={!visible}
    >
      <motion.nav
        ref={navRef}
        className={`adaptive-nav${expanded ? ' adaptive-nav--expanded' : ''}`}
        aria-label="Section navigation"
      >
        <div id="adaptive-nav-menu-left" className="adaptive-nav-menu adaptive-nav-menu--left" inert={!expanded} aria-hidden={!expanded}>
          {sections.slice(0, 3).map((section, index) => (
            <a key={section.id} href={`#${section.id}`} className={active === section.id ? 'is-active' : ''} aria-current={active === section.id ? 'location' : undefined} style={{ '--nav-item-index': index }}>
              {section.label}
            </a>
          ))}
        </div>
        <button
          ref={buttonRef}
          className="adaptive-nav-toggle"
          type="button"
          aria-expanded={expanded}
          aria-controls="adaptive-nav-menu-left adaptive-nav-menu"
          aria-label={expanded ? 'Close navigation' : 'Open navigation'}
          onClick={() => setExpanded((current) => !current)}
        >
          GR
        </button>
        <div id="adaptive-nav-menu" className="adaptive-nav-menu adaptive-nav-menu--right" inert={!expanded} aria-hidden={!expanded}>
          {sections.slice(3).map((section, index) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={active === section.id ? 'is-active' : ''}
              aria-current={active === section.id ? 'location' : undefined}
              style={{ '--nav-item-index': index }}
            >
              {section.label}
            </a>
          ))}
        </div>
      </motion.nav>
    </motion.div>
  );
}

const root = document.getElementById('adaptive-nav-root');
if (root) createRoot(root).render(<AdaptiveNavigation />);
