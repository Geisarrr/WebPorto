import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import Strands from './Strands';

function ContactOrb() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = document.getElementById('contact');
    if (!section) return undefined;
    section.classList.add('contact--animated');

    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      section.classList.add('contact--visible');
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setVisible(true);
        section.classList.add('contact--visible');
        observer.disconnect();
      }
    }, { threshold: 0.2 });

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return visible ? <Strands lightMode listening energy={0.7} maxDevicePixelRatio={1.5} /> : null;
}

const root = document.getElementById('contact-orb-root');
if (root) createRoot(root).render(<ContactOrb />);
