import { initLenis } from './lenis-init.js';
import { observeFadeIn, observeStagger } from './observers.js';
import { initHero } from './hero.js';
import { initLaunch } from './launch.js';

document.addEventListener('DOMContentLoaded', () => {
  initLenis();
  initHero();
  initLaunch();
  observeFadeIn('.fade-in');
  observeStagger('.stagger-children');
});
