/* Experience roadmap: draws the road through every board and fills the line on scroll. */
(() => {
  const roadmap = document.querySelector('.roadmap');
  if (!roadmap) return;

  const list = roadmap.querySelector('.roadmap__list');
  const stops = Array.from(roadmap.querySelectorAll('.roadmap__stop'));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = window.matchMedia('(max-width: 800px)');
  const svgNS = 'http://www.w3.org/2000/svg';

  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('class', 'roadmap__road');
  svg.setAttribute('aria-hidden', 'true');
  const [edge, asphalt, line] = ['edge', 'asphalt', 'line'].map((name) => {
    const path = document.createElementNS(svgNS, 'path');
    path.setAttribute('class', `roadmap__${name}`);
    svg.appendChild(path);
    return path;
  });
  roadmap.insertBefore(svg, list);

  const addMarker = (className, text = '') => {
    const marker = document.createElement('span');
    marker.className = className;
    marker.setAttribute('aria-hidden', 'true');
    marker.textContent = text;
    roadmap.appendChild(marker);
    return marker;
  };
  const nodes = stops.map(() => addMarker('roadmap__node'));
  const years = stops
    .map((stop, index) => ({ index, text: stop.dataset.year }))
    .filter((year) => year.text)
    .map((year) => ({ ...year, marker: addMarker('roadmap__year', year.text) }));

  let nodeYs = [];
  let samples = [];
  let total = 0;
  let frame = 0;

  const place = (marker, x, y) => {
    marker.style.left = `${x}px`;
    marker.style.top = `${y}px`;
  };

  const layout = () => {
    const box = roadmap.getBoundingClientRect();
    const isNarrow = narrow.matches;
    const center = isNarrow ? 24 : box.width / 2;
    const sway = isNarrow ? 5 : 34;
    const points = stops.map((stop, index) => {
      const rect = stop.getBoundingClientRect();
      return { x: center + (index % 2 ? sway : -sway), y: rect.top - box.top + rect.height / 2 };
    });
    nodeYs = points.map((point) => point.y);

    const route = [{ x: center, y: 30 }, ...points, { x: center, y: box.height - 30 }];
    let d = `M${route[0].x} ${route[0].y}`;
    for (let i = 1; i < route.length; i += 1) {
      const from = route[i - 1];
      const to = route[i];
      const middle = (from.y + to.y) / 2;
      d += ` C${from.x} ${middle} ${to.x} ${middle} ${to.x} ${to.y}`;
    }
    [edge, asphalt, line].forEach((path) => path.setAttribute('d', d));

    points.forEach((point, index) => place(nodes[index], point.x, point.y));
    years.forEach(({ index, marker }) => {
      const y = index ? (points[index - 1].y + points[index].y) / 2 : 30;
      place(marker, isNarrow ? 26 : center, y);
    });

    total = line.getTotalLength();
    samples = Array.from({ length: 201 }, (_, i) => ({ length: (total * i) / 200, y: line.getPointAtLength((total * i) / 200).y }));
    line.style.strokeDasharray = `${total} ${total}`;
    draw();
  };

  const draw = () => {
    frame = 0;
    const y = reducedMotion.matches ? Infinity : window.innerHeight * 0.62 - roadmap.getBoundingClientRect().top;
    const next = samples.findIndex((sample) => sample.y >= y);
    let length = next < 0 ? total : 0;
    if (next > 0) {
      const from = samples[next - 1];
      const to = samples[next];
      length = from.length + ((to.length - from.length) * (y - from.y)) / (to.y - from.y || 1);
    }
    line.style.strokeDashoffset = total - length;
    line.style.visibility = length > 0 ? 'visible' : 'hidden';
    const revealY = window.innerHeight * 0.88;
    stops.forEach((stop) => {
      if (stop.getBoundingClientRect().top < revealY) stop.classList.add('is-visible');
    });
    nodes.forEach((node, index) => node.classList.toggle('is-passed', nodeYs[index] <= y));
  };
  const requestDraw = () => {
    if (!frame) frame = requestAnimationFrame(draw);
  };

  if (!reducedMotion.matches) roadmap.classList.add('is-animated');
  layout();
  new ResizeObserver(layout).observe(roadmap);
  document.fonts?.ready.then(layout);
  window.addEventListener('scroll', requestDraw, { passive: true });
  window.addEventListener('resize', requestDraw);
  reducedMotion.addEventListener('change', requestDraw);
})();
