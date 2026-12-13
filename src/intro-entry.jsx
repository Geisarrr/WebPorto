import React, { useCallback, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import DecryptedText from './DecryptedText';

function Intro() {
  const finished = useRef(false);
  const onComplete = useCallback(() => {
    if (finished.current) return;
    finished.current = true;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(() => {
      document.querySelector('#intro-screen')?.classList.add('intro-screen--exit');
      window.setTimeout(() => {
        document.documentElement.classList.remove('intro-active');
        document.documentElement.classList.add('hero-entering');
        document.querySelector('.site-frame')?.removeAttribute('inert');
        window.dispatchEvent(new Event('portfolio:intro-complete'));
      }, reduced ? 0 : 1400);
    }, reduced ? 250 : 1000);
  }, []);

  useEffect(() => {
    const site = document.querySelector('.site-frame');
    site?.setAttribute('inert', '');
    return () => site?.removeAttribute('inert');
  }, []);

  return <DecryptedText text="Glad you made it here." animateOn="view" sequential revealDirection="start" speed={110} effect="scramble" onComplete={onComplete} />;
}

const root = document.getElementById('intro-root');
if (root) createRoot(root).render(<Intro />);
