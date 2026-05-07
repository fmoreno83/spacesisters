/**
 * Hero Scene — cinematic entry animation sequence.
 * Called once on DOMContentLoaded.
 */

export function initHero() {
  const hero = document.getElementById('hero');
  if (!hero) return;

  const nebula = hero.querySelector('.hero__nebula');
  const jupiter = hero.querySelector('.hero__jupiter');
  const titleLine1 = hero.querySelector('.hero__title-line1');
  const titleLine2 = hero.querySelector('.hero__title-line2');
  const tagline = hero.querySelector('.hero__tagline');
  const subtext = hero.querySelector('.hero__subtext');
  const scrollIndicator = hero.querySelector('.hero__scroll-indicator');
  const hudOverlay = hero.querySelector('.hero__hud-overlay');

  // Stagger the entrance sequence
  const sequence = [
    { el: nebula,          delay: 200,  className: 'is-visible' },
    { el: jupiter,         delay: 400,  className: 'is-visible' },
    { el: hudOverlay,      delay: 600,  className: 'hud-corners-visible' },
    { el: titleLine1,      delay: 800,  className: 'is-visible' },
    { el: titleLine2,      delay: 1000, className: 'is-visible' },
    { el: tagline,         delay: 1400, className: 'is-visible' },
    { el: subtext,         delay: 1700, className: 'is-visible' },
    { el: scrollIndicator, delay: 2200, className: 'is-visible' },
  ];

  sequence.forEach(({ el, delay, className }) => {
    if (!el) return;
    setTimeout(() => el.classList.add(className), delay);
  });

  // Parallax on scroll
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (jupiter) {
      jupiter.style.transform = `translateY(${scrollY * 0.15}px)`;
    }
    if (nebula) {
      nebula.style.transform = `translateY(${scrollY * 0.05}px)`;
    }
  }, { passive: true });
}
