import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  siPython,
  siOpenjdk,
  siPhp,
  siLaravel,
  siHtml5,
  siCss,
  siJavascript,
  siKotlin,
  siDocker,
  siFigma,
  siGithub,
  siGoogle,
  siGoogledocs,
  siGoogledrive,
  siGooglesheets,
  siNotion
} from 'simple-icons';
import OrbitingCircles from './OrbitingCircles';

const technologies = [
  { name: 'Python', icon: siPython },
  { name: 'Java', icon: siOpenjdk },
  { name: 'PHP', icon: siPhp },
  { name: 'Laravel', icon: siLaravel },
  { name: 'SQL', short: 'SQL', color: '#4479A1' },
  { name: 'HTML', icon: siHtml5 },
  { name: 'CSS', icon: siCss },
  { name: 'JavaScript', icon: siJavascript },
  { name: 'Kotlin', icon: siKotlin },
  { name: 'Docker', icon: siDocker },
  { name: 'OrbStack', short: 'Orb', color: '#4D75E8' },
  { name: 'Figma', icon: siFigma },
  { name: 'GitHub', icon: siGithub },
  { name: 'Google Workspace', icon: siGoogle },
  { name: 'Google Docs', icon: siGoogledocs },
  { name: 'Google Drive', icon: siGoogledrive },
  { name: 'Spreadsheet', icon: siGooglesheets },
  { name: 'Notion', icon: siNotion }
];

function TechStack() {
  return (
    <div className="tech-stack-content">
      <div className="tech-stack-copy">
        <h2>Tools behind<br /><span>the ideas.</span></h2>
        <p className="tech-stack-description">
          The languages, platforms, and tools I use to build, explore, and collaborate.
        </p>
        <ul className="tech-stack-list" aria-label="Technologies and tools">
          {technologies.map((technology) => (
            <li key={technology.name}>{technology.name}</li>
          ))}
        </ul>
      </div>
      <div className="orbit-visual" aria-label="Orbiting technology icons">
        <div className="orbit-center" aria-hidden="true">&lt;&gt;</div>
        <OrbitingCircles items={technologies.slice(0, 5)} radius="24cqw" duration={32} reverse />
        <OrbitingCircles items={technologies.slice(5, 11)} radius="35cqw" duration={42} />
        <OrbitingCircles items={technologies.slice(11)} radius="46cqw" duration={55} reverse />
      </div>
    </div>
  );
}

const root = document.getElementById('tech-stack-root');
if (root) {
  createRoot(root).render(<TechStack />);
}
