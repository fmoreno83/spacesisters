/**
 * IntersectionObserver helpers for fade-in and stagger animations.
 */

const defaultOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -60px 0px',
};

export function observeFadeIn(selector = '.fade-in', options = {}) {
  const elements = document.querySelectorAll(selector);
  if (!elements.length) return;

  const opts = { ...defaultOptions, ...options };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, opts);

  elements.forEach((el) => observer.observe(el));
  return observer;
}

export function observeStagger(selector = '.stagger-children', options = {}) {
  const elements = document.querySelectorAll(selector);
  if (!elements.length) return;

  const opts = { ...defaultOptions, ...options };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, opts);

  elements.forEach((el) => observer.observe(el));
  return observer;
}

/** Returns scroll progress (0–1) for an element relative to the viewport. */
export function getScrollProgress(element) {
  const rect = element.getBoundingClientRect();
  const windowHeight = window.innerHeight;
  const totalHeight = rect.height - windowHeight;
  const scrolled = -rect.top;
  return Math.max(0, Math.min(1, scrolled / totalHeight));
}
