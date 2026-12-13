/* Add subtle pointer tilt to the About profile card. */
(() => {
  const card = document.querySelector('.profile-card');
  const motion = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  if (!card) return;

  card.addEventListener('pointermove', (event) => {
    if (!motion.matches) return;
    const rect = card.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
    card.style.setProperty('--card-x', `${(x * 100).toFixed(1)}%`);
    card.style.setProperty('--card-y', `${(y * 100).toFixed(1)}%`);
    card.style.setProperty('--card-rotate-x', `${((0.5 - y) * 10).toFixed(2)}deg`);
    card.style.setProperty('--card-rotate-y', `${((x - 0.5) * 10).toFixed(2)}deg`);
  });

  const reset = () => {
    ['--card-x', '--card-y', '--card-rotate-x', '--card-rotate-y'].forEach((property) => card.style.removeProperty(property));
  };
  card.addEventListener('pointerleave', reset);
  motion.addEventListener('change', reset);
})();
