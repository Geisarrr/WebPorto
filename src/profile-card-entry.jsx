import React from 'react';
import { createRoot } from 'react-dom/client';
import ProfileCard from './ProfileCard';

const root = document.getElementById('profile-card-root');
if (root) {
  createRoot(root).render(
    <ProfileCard
      name="Geisar Rampan"
      title="Informatics Engineering"
      handle="grampannn"
      status="Open to collaboration"
      contactText="Contact"
      avatarUrl="images/geisar-profile-new.png"
      iconUrl="images/html-pattern.svg"
      holo={0.45}
      glare={0.15}
      tiltStrength={12}
      parallax={8}
      radius={16}
      enableTilt
      intro
      theme="light"
      onContactClick={() => { window.location.href = 'mailto:rampangeisar@gmail.com'; }}
    />
  );
}
