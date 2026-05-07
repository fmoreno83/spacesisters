import { observeFadeIn } from './observers.js';

export function initCruise() {
  const section = document.getElementById('cruise');
  if (!section) return;

  // The rocket drift animation is pure CSS via .cruise__mini-rocket.
  // Just wire up the fade-in observer for content.
  observeFadeIn('#cruise .fade-in');
}
