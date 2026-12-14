import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { createPortal } from 'react-dom';
import { siGithub } from 'simple-icons';
import GlassFolder from './GlassFolder';
import './works-wheel.css';

const works = [
  { title: 'AERIS', subtitle: 'Air intelligence platform', href: 'https://github.com/Geisarrr/AERIS-AI-Powered-Air-Intelligence-Platform', logo: 'assets/work/aeris-logo.svg', theme: 'aeris' },
  { title: 'FleetDesk', subtitle: 'Fleet management system', href: 'https://github.com/Geisarrr/FleetDesk', logo: 'assets/work/fleet-logo.svg', image: 'assets/work/fleet-hero.png', theme: 'fleet' },
  { title: 'BetterEat', subtitle: 'Food and nutrition', href: 'https://github.com/Geisarrr/BetterEat', theme: 'better' },
  { title: 'Panenku', subtitle: 'Farm-to-buyer Android app', href: 'https://github.com/Geisarrr/Panenku', theme: 'panenku' },
  { title: 'URLFraudDetection', subtitle: 'Fraudulent URL detection', href: 'https://github.com/Geisarrr/URLFraudDetection', theme: 'fraud' },
  { title: 'TLC trip pipeline', subtitle: 'Trip data analysis and visualization', href: 'https://github.com/maulnite/rdv1-analisis-dan-visualisasi-tlc-trip', theme: 'tlc' },
  { title: 'LoanIQ', subtitle: 'Loan approval intelligence', href: 'https://github.com/Geisarrr/Loan-Approval-App', theme: 'loan' },
  { title: 'Project IELS', subtitle: 'Education and data', href: 'https://github.com/Geisarrr/Project-IELS', theme: 'iels' }
];

const projectDetails = {
  AERIS: {
    description: 'An air intelligence platform bringing historical and current air-quality data together in one dashboard.',
    focus: 'PM2.5 monitoring, forecasting, anomaly detection, and air-quality insights.',
    stack: ['Next.js', 'FastAPI', 'PostgreSQL', 'PostGIS', 'Redis', 'Docker']
  },
  FleetDesk: {
    description: 'A fleet management system for coordinating company vehicles and transport requests.',
    focus: 'Vehicle bookings, driver assignments, multi-level approvals, and operational monitoring.',
    stack: ['React', 'Vite', 'Laravel', 'PHP', 'MySQL']
  },
  BetterEat: {
    description: 'A nutrition and healthy eating web app built around Indonesian food composition data.',
    focus: 'Daily nutrition tracking, healthy recipes, personal profiles, and community discussion.',
    stack: ['Laravel', 'PHP', 'Blade', 'Tailwind CSS', 'Alpine.js', 'MySQL']
  },
  Panenku: {
    description: 'An Android marketplace connecting farmers directly with buyers of agricultural produce.',
    focus: 'Product catalogues, inventory, orders, payments, and seller verification.',
    stack: ['Kotlin', 'Jetpack Compose', 'Spring Boot', 'PostgreSQL', 'Docker']
  },
  URLFraudDetection: {
    description: 'An API for analysing potentially fraudulent URLs, including links obtained from QR codes.',
    focus: 'URL feature extraction and machine-learning classification of suspicious links.',
    stack: ['Python', 'FastAPI', 'XGBoost', 'scikit-learn', 'OpenCV']
  },
  'TLC trip pipeline': {
    description: 'An end-to-end data pipeline exploring how weather affects New York City taxi trips.',
    focus: 'Trip demand, journey duration, fares, tips, and geographic patterns.',
    stack: ['Python', 'Apache Airflow', 'DuckDB', 'Pandas', 'Streamlit', 'Docker']
  },
  LoanIQ: {
    description: 'A machine-learning application that estimates loan eligibility from applicant and financial data.',
    focus: 'Binary loan approval prediction and model confidence visualisation.',
    stack: ['Python', 'Streamlit', 'XGBoost', 'scikit-learn']
  },
  'Project IELS': {
    description: 'A collection of education and career-planning datasets with an early Python notebook.',
    focus: 'Organising datasets for exploration of education, career planning, and student outcomes.',
    stack: ['Python', 'Jupyter Notebook', 'CSV', 'Excel']
  }
};

function ProjectAbout({ work, origin, onClose }) {
  const dialogRef = useRef(null);
  const closingRef = useRef(false);
  const details = projectDetails[work.title];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    dialog.showModal();
    if (origin && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const destination = dialog.getBoundingClientRect();
      const x = origin.left + origin.width / 2 - (destination.left + destination.width / 2);
      const y = origin.top + origin.height / 2 - (destination.top + destination.height / 2);
      const scaleX = Math.max(0.05, origin.width / destination.width);
      const scaleY = Math.max(0.05, origin.height / destination.height);
      dialog.animate([
        { transform: `translate(${x}px, ${y}px) scale(${scaleX}, ${scaleY})`, opacity: 0.75, offset: 0 },
        { transform: `translate(${x * 0.65}px, ${y * 0.65 - 28}px) scale(${scaleX + (1 - scaleX) * 0.3}, ${scaleY + (1 - scaleY) * 0.3})`, opacity: 1, offset: 0.35 },
        { transform: 'translate(0, 0) scale(1)', opacity: 1, offset: 1 }
      ], { duration: 720, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'both' });
    }
    return () => dialog.close();
  }, [origin]);

  const closeAbout = () => {
    const dialog = dialogRef.current;
    if (!dialog || closingRef.current) return;
    closingRef.current = true;
    if (!origin || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onClose();
      return;
    }

    dialog.getAnimations().forEach((animation) => animation.cancel());
    const destination = dialog.getBoundingClientRect();
    const x = origin.left + origin.width / 2 - (destination.left + destination.width / 2);
    const y = origin.top + origin.height / 2 - (destination.top + destination.height / 2);
    const scaleX = Math.max(0.05, origin.width / destination.width);
    const scaleY = Math.max(0.05, origin.height / destination.height);
    dialog.classList.add('project-about--closing');
    const animation = dialog.animate([
      { transform: 'translate(0, 0) scale(1)', opacity: 1, offset: 0 },
      { transform: `translate(${x * 0.65}px, ${y * 0.65 - 28}px) scale(${scaleX + (1 - scaleX) * 0.3}, ${scaleY + (1 - scaleY) * 0.3})`, opacity: 1, offset: 0.5 },
      { transform: `translate(${x}px, ${y}px) scale(${scaleX}, ${scaleY})`, opacity: 0, offset: 1 }
    ], { duration: 650, easing: 'cubic-bezier(.4, 0, .8, .4)', fill: 'forwards' });
    animation.finished.then(onClose).catch(() => {});
  };

  return createPortal(
    <dialog className="project-about" ref={dialogRef} onClose={onClose} onCancel={(event) => { event.preventDefault(); closeAbout(); }} onClick={(event) => { if (event.target === event.currentTarget) closeAbout(); }} aria-labelledby="project-about-title">
      <div className="project-about-header">
        <span>ABOUT / PROJECT</span>
        <button type="button" onClick={closeAbout} aria-label="Close project details">×</button>
      </div>
      <h3 id="project-about-title">{work.title}</h3>
      <p className="project-about-description">{details.description}</p>
      <div className="project-about-section">
        <h4>Focus</h4>
        <p>{details.focus}</p>
      </div>
      <div className="project-about-section">
        <h4>Tech stack</h4>
        <ul>{details.stack.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>
      <a className="project-about-link" href={work.href}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d={siGithub.path} fill="currentColor" /></svg>
        View repository ↗
      </a>
    </dialog>,
    document.body
  );
}

function WorksWheel() {
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const wheelRef = useRef(null);
  const cards = useRef([]);
  const labelRef = useRef(null);
  const titleRef = useRef(null);
  const turn = useRef(0);
  const target = useRef(0);
  const [active, setActive] = useState(0);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [opened, setOpened] = useState(false);
  const [aboutWork, setAboutWork] = useState(null);
  const [openFolder, setOpenFolder] = useState(null);
  const metrics = useMemo(() => {
    const width = Math.min(size.height * 0.31 * 1.45, size.width * (size.width < 700 ? 0.55 : 0.34));
    const height = width / 1.45;
    return { width, height, ring: height * 1.14, drum: height * 2.22, bow: height * 0.8, depth: height * 2.7, scale: Math.min(1, Math.max(0.16, (2 * Math.PI * height * 1.14 / works.length * 0.82) / (width || 1))) };
  }, [size]);
  useEffect(() => {
    const update = () => {
      const track = trackRef.current;
      const stage = stageRef.current;
      if (!track || !stage) return;
      const distance = track.offsetHeight - stage.offsetHeight;
      const progress = distance > 0 ? -track.getBoundingClientRect().top / distance : 0;
      target.current = Math.max(0, Math.min(works.length, progress * works.length));
      setOpened(target.current > 0.05);
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    const element = stageRef.current;
    if (!element) return undefined;
    const resize = () => setSize({ width: element.clientWidth, height: element.clientHeight });
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    resize();
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (aboutWork) return undefined;
    const closeFolderOnScroll = () => setOpenFolder(null);
    window.addEventListener('scroll', closeFolderOnScroll, { passive: true });
    return () => window.removeEventListener('scroll', closeFolderOnScroll);
  }, [aboutWork]);

  useEffect(() => {
    if (!size.height) return undefined;
    let frame;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const draw = () => {
      turn.current += (target.current - turn.current) * (reduced ? 1 : 0.12);
      const progress = Math.min(1, Math.max(0, turn.current));
      const position = Math.max(0, turn.current - 1);
      if (wheelRef.current) {
        const horizontalOffset = size.width > 700 ? size.width * 0.065 : 0;
        wheelRef.current.style.transform = `translateX(${progress * horizontalOffset}px) translateZ(${-progress * metrics.drum}px)`;
      }
      cards.current.forEach((card, index) => {
        if (!card) return;
        const distance = index - position;
        const degrees = distance * 40;
        const bow = -metrics.bow * (1 - Math.cos(degrees * Math.PI / 180));
        card.style.transform = `translateX(${progress * bow}px) rotateZ(${(1 - progress) * distance * 360 / works.length}deg) translateY(${-(1 - progress) * metrics.ring}px) rotateX(${progress * degrees}deg) translateZ(${progress * metrics.drum}px)`;
        const isFront = Math.abs(distance) < 0.5;
        const isNeighbour = Math.abs(distance) <= 1.6;
        const fadeOut = Math.min(1, Math.max(0, (progress - 0.08) / 0.38));
        const fadeIn = Math.min(1, Math.max(0, (progress - 0.7) / 0.3));
        const visibility = isFront ? 1 : isNeighbour ? (1 - fadeOut) + fadeIn : 1 - fadeOut;
        card.style.opacity = String(Math.min(1, Math.max(0, visibility)));
        card.style.pointerEvents = progress > 0.9 && Math.abs(distance) < 0.5 ? 'auto' : 'none';
        card.style.zIndex = String(100 - Math.round(Math.abs(distance) * 2));
        const folderScale = Math.pow(progress, 1.6);
        card.firstElementChild.style.transform = `scale(${metrics.scale + (1 - metrics.scale) * folderScale})`;
      });
      if (labelRef.current) labelRef.current.style.opacity = String(1 - progress);
      if (titleRef.current) titleRef.current.style.opacity = String(progress);
      const next = Math.min(works.length - 1, Math.max(0, Math.round(position)));
      setActive((previous) => previous === next ? previous : next);
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [metrics, size.height, size.width]);

  return (
    <>
    <div className="works-wheel-track" ref={trackRef}>
    <div className="works-wheel" ref={stageRef} aria-label="Selected projects">
      <div className="works-stage" style={{ perspective: `${metrics.depth}px` }}>
        <div className="works-wheel-inner" ref={wheelRef}>
          {works.map((work, index) => (
            <div className="works-wheel-card" key={work.title} ref={(node) => { cards.current[index] = node; }}
              style={{ width: metrics.width, height: metrics.height, marginLeft: -metrics.width / 2, marginTop: -metrics.height / 2 }}
              inert={!(opened && index === active)}>
              <div className="works-folder-scale">
                {metrics.height > 0 && (
                  <GlassFolder
                    label={work.title}
                    meta={work.subtitle}
                    width={metrics.height * 1.24}
                    art={['glacier', 'aurora', 'verdant', 'verdant', 'glacier', 'aurora', 'dusk', 'glacier'][index]}
                    image={work.image}
                    seed={index + 3}
                    files={[
                      { name: 'About', meta: 'Project details' },
                      { name: 'GitHub repository', meta: 'Source code', href: work.href }
                    ]}
                    action="none"
                    open={openFolder === index}
                    onOpenChange={(next) => {
                      if (!aboutWork) setOpenFolder(next ? index : null);
                    }}
                    onFileSelect={(file, index, element) => {
                      if (file.name === 'About') setAboutWork({ work, origin: element.getBoundingClientRect() });
                    }}
                    appear={false}
                  />
                )}
                <a className="works-card-action" href={work.href} aria-label={`View ${work.title} on GitHub`}>
                  <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true"><path d={siGithub.path} fill="currentColor" /></svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="works-wheel-label" ref={labelRef}>works</div>
      <div className="works-wheel-title" ref={titleRef}><span>SELECTED WORK / {String(active + 1).padStart(2, '0')}</span><strong>{works[active].title}</strong><small>{works[active].subtitle}</small></div>
      <ol className={`works-wheel-index${opened ? ' is-visible' : ''}`} aria-label="Projects" aria-hidden={!opened}>
        {works.map((work, index) => <li key={work.title} className={opened && index === active ? 'is-active' : ''}>{String(index + 1).padStart(2, '0')} <span>{work.title}</span></li>)}
      </ol>
      <div className="works-wheel-controls">
        <span>SCROLL TO EXPLORE ↓</span>
      </div>
    </div>
    </div>
    {aboutWork && <ProjectAbout work={aboutWork.work} origin={aboutWork.origin} onClose={() => setAboutWork(null)} />}
    </>
  );
}

const root = document.getElementById('works-wheel-root');
if (root) createRoot(root).render(<WorksWheel />);
