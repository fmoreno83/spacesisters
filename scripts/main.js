import { initLenis } from './lenis-init.js';
import { observeFadeIn, observeStagger } from './observers.js';
import { initHero } from './hero.js';
import { initLaunch } from './launch.js';
import { initCharacterSections } from './character-sections.js';
import { initCruise } from './cruise.js';
import { initJupiterArrival } from './jupiter-arrival.js';

document.addEventListener('DOMContentLoaded', () => {
  initLenis();
  initHero();
  initLaunch();
  initCruise();
  initJupiterArrival();

  // Character sections load async from JSON, then observe
  initCharacterSections();

  // Global fade-in and stagger observers
  observeFadeIn('.fade-in');
  observeStagger('.stagger-children');
});
