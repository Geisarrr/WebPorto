import React from 'react';
import { createRoot } from 'react-dom/client';
import FlexCarousel from './FlexCarousel';

// Replace each src with the corresponding activity photo when available.
const items = [
  { src: 'images/experience/placeholder-01.svg', alt: 'Placeholder for GDG on Campus experience', title: 'GDG on Campus', subtitle: 'Community leadership' },
  { src: 'images/experience/placeholder-02.svg', alt: 'Placeholder for Software Engineering Laboratory experience', title: 'Software Engineering Laboratory', subtitle: 'Laboratory assistant' },
  { src: 'images/experience/placeholder-03.svg', alt: 'Placeholder for Systems Analysis and Design experience', title: 'Systems Analysis & Design', subtitle: 'Mentorship and teaching' },
  { src: 'images/experience/placeholder-04.svg', alt: 'Placeholder for BEM FILKOM experience', title: 'BEM FILKOM', subtitle: 'External relations' },
  { src: 'images/experience/placeholder-05.svg', alt: 'Placeholder for FILKOM Goes to School experience', title: 'FILKOM Goes to School', subtitle: 'Volunteering' }
];

const root = document.getElementById('experience-carousel');
if (root) {
  createRoot(root).render(
    <FlexCarousel
      items={items}
      preset="liquid"
      intro="rise"
      cardHeight={0.56}
      gap={12}
      squeeze={0.2}
      focusOnClick
      captions
      fit="portrait"
      bend={0.14}
      lensWidth={0.8}
      lensHeight={1.14}
      captureWheel={false}
    />
  );
}
