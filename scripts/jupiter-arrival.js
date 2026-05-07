import { getScrollProgress } from './observers.js';

export function initJupiterArrival() {
  const section = document.getElementById('jupiter-arrival');
  if (!section) return;

  const jupiter = section.querySelector('.arrival__jupiter');
  const europaMarker = section.querySelector('.arrival__europa-marker');
  const textBlocks = section.querySelectorAll('.arrival__text-block');
  const flashOverlay = document.querySelector('.flash-overlay');

  let lastProgress = -1;
  let finalFlashFired = false;

  function updateArrival() {
    const progress = getScrollProgress(section);
    if (Math.abs(progress - lastProgress) < 0.001) return;
    lastProgress = progress;

    // ── Jupiter scale: 0.18 → 1.0 ──
    const scale = 0.18 + progress * 0.82;
    // Contrast sharpens as we approach
    const contrast = 1 + progress * 0.4;
    if (jupiter) {
      jupiter.style.transform = `translate(-50%, -50%) scale(${scale})`;
      jupiter.style.filter = `contrast(${contrast})`;
    }

    // ── Europa marker appears at 0.5 ──
    if (europaMarker) {
      if (progress >= 0.5) {
        europaMarker.classList.add('is-visible');
        // Move marker to Europa-ish position on planet surface
        const jupiterSize = parseFloat(getComputedStyle(jupiter).width) || 400;
        const offset = scale * jupiterSize * 0.3;
        europaMarker.style.transform = `translate(calc(-50% + ${offset * 0.5}px), calc(-50% - ${offset * 0.4}px))`;
      } else {
        europaMarker.classList.remove('is-visible');
      }
    }

    // ── Text blocks by threshold ──
    const thresholds = [0.05, 0.35, 0.65];
    textBlocks.forEach((block, i) => {
      if (progress >= thresholds[i]) {
        block.classList.add('is-visible');
      } else {
        block.classList.remove('is-visible');
      }
    });

    // ── Final flash at 0.92 ──
    if (progress >= 0.92 && !finalFlashFired && flashOverlay) {
      finalFlashFired = true;
      flashOverlay.style.opacity = '0.2';
      setTimeout(() => { flashOverlay.style.opacity = '0'; }, 250);
      setTimeout(() => { finalFlashFired = false; }, 3000);
    }
    if (progress < 0.9) finalFlashFired = false;
  }

  window.addEventListener('scroll', updateArrival, { passive: true });
  updateArrival();
}
