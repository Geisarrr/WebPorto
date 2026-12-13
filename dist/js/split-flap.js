/* Split-flap introduction adapted for the portfolio's static HTML. */
(() => {
  const title = document.querySelector('#hero-title');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!title || reducedMotion.matches) return;

  const words = title.querySelectorAll('.hero-line > span');
  const alphabet = 'abcdefghijklmnopqrstuvwxyz';
  const flipDuration = 120;
  const flipsPerCharacter = 8;
  const characterDelay = 60;
  const loopDelay = 5000;

  words.forEach((word, wordIndex) => {
    const originalText = word.textContent;
    const characters = Array.from(originalText);
    const fragment = document.createDocumentFragment();

    characters.forEach((character, index) => {
      const letter = document.createElement('span');
      letter.className = 'flap-letter';
      letter.setAttribute('aria-hidden', 'true');
      letter.textContent = character === ' ' ? '\u00a0' : character;
      fragment.appendChild(letter);

      if (!/[a-z]/i.test(character)) return;

      const start = wordIndex * 85 + index * characterDelay;
      const play = () => {
        if (reducedMotion.matches) return;
        let flips = 0;
        const flip = () => {
          letter.classList.remove('is-flipping');
          void letter.offsetWidth;
          letter.textContent = alphabet[Math.floor(Math.random() * alphabet.length)];
          letter.classList.add('is-flipping');
          flips += 1;

          if (flips < flipsPerCharacter) {
            window.setTimeout(flip, flipDuration);
          } else {
            window.setTimeout(() => {
              letter.textContent = character;
              letter.classList.remove('is-flipping');
              window.setTimeout(play, loopDelay);
            }, flipDuration);
          }
        };
        flip();
      };
      if (document.documentElement.classList.contains('intro-active')) {
        window.addEventListener('portfolio:intro-complete', () => window.setTimeout(play, start + 5950), { once: true });
      } else {
        window.setTimeout(play, start);
      }
    });

    word.replaceChildren(fragment);
  });
})();
