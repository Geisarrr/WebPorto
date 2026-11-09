// Adapted from the React Bits PillNav interaction for a static, section-based page.
(() => {
  const nav = document.querySelector('.pill-nav');
  const indicator = nav?.querySelector('.pill-nav__glide');
  if (!nav || !indicator) return;
  const links = [...nav.querySelectorAll('a')];
  const sections = links.map(link => document.querySelector(link.getAttribute('href')));
  let active = 0;
  let hover = null;
  // Posisi indikator pill pada tautan yang aktif atau disorot.
  const show = index => {
    const link = links[index];
    if (!link) return;
    indicator.style.width = `${link.offsetWidth}px`;
    indicator.style.transform = `translateX(${link.offsetLeft}px)`;
  };
  const setActive = index => {
    active = index;
    links.forEach((link, i) => i === index ? link.setAttribute('aria-current', 'location') : link.removeAttribute('aria-current'));
    if (hover === null) show(active);
  };
  // Interaksi pointer, keyboard, dan klik.
  links.forEach((link, index) => {
    link.addEventListener('pointerenter', event => { if (event.pointerType !== 'touch') { hover = index; show(index); } });
    link.addEventListener('focus', () => { hover = index; show(index); });
    link.addEventListener('blur', () => { hover = null; show(active); });
    link.addEventListener('click', () => setActive(index));
  });
  nav.addEventListener('pointerleave', () => { hover = null; show(active); });
  let pending = false;
  // Sesuaikan ukuran navbar dan bagian aktif saat halaman bergulir.
  const update = () => {
    pending = false;
    nav.classList.toggle('is-compact', window.scrollY > 40);
    const marker = window.scrollY + window.innerHeight * .35;
    let current = 0;
    sections.forEach((section, index) => { if (section && section.getBoundingClientRect().top + window.scrollY <= marker) current = index; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = sections.length - 1;
    setActive(current);
  };
  window.addEventListener('scroll', () => { if (!pending) { pending = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener('resize', () => show(hover ?? active));
  document.fonts?.ready.then(() => show(hover ?? active));
  update();
  nav.classList.add('ready');
})();
