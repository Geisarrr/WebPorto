import React from 'react';
import { createRoot } from 'react-dom/client';
import ShapeBlur from './ShapeBlur';

const root = document.getElementById('hero-shape-blur');
if (root) {
  createRoot(root).render(
    <ShapeBlur
      shape="rect"
      size={0.98}
      color="#767873"
      thickness={2}
      roundness={0.02}
      echoes={1}
      spacing={18}
      blur={16}
      lensSize={0.3}
      lensSoftness={0.7}
      chroma={0.15}
      idle
    />
  );
}

// Blur a duplicate of the portrait only where the cursor passes over it.
const portrait = document.querySelector('.hero-portrait');
const hero = document.querySelector('.hero');
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (portrait && hero) {
  const reset = () => portrait.style.setProperty('--photo-blur-opacity', '0');
  hero.addEventListener('pointermove', (event) => {
    if (motion.matches || event.pointerType === 'touch') { reset(); return; }
    const bounds = portrait.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    const inside = x >= 0 && x <= bounds.width && y >= 0 && y <= bounds.height;
    portrait.style.setProperty('--photo-blur-x', `${x}px`);
    portrait.style.setProperty('--photo-blur-y', `${y}px`);
    portrait.style.setProperty('--photo-blur-opacity', inside ? '1' : '0');
  }, { passive: true });
  hero.addEventListener('pointerleave', reset);
  motion.addEventListener('change', reset);
}
