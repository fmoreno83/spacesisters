import { getScrollProgress } from './observers.js';

/**
 * Launch Sequence — scroll-driven rocket animation.
 */

export function initLaunch() {
  const section = document.getElementById('launch');
  if (!section) return;

  const rocketWrap = section.querySelector('.launch__rocket-wrap');
  const rocketSvg = section.querySelector('.launch__rocket-svg');
  const flame = section.querySelector('.launch__flame');
  const trail = section.querySelector('.launch__trail');
  const countdown = section.querySelector('.launch__hud-countdown');
  const thrustBar = section.querySelector('[data-thrust-bar]');
  const altitudeVal = section.querySelector('[data-altitude]');
  const statusVal = section.querySelector('[data-status]');
  const flashOverlay = document.querySelector('.flash-overlay');

  // Narrative blocks by progress threshold
  const narrativeBlocks = section.querySelectorAll('.launch__narrative-block');

  let lastProgress = -1;
  let flashFired = false;

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function easeInQuad(t) {
    return t * t;
  }

  function updateLaunch() {
    const progress = getScrollProgress(section);
    if (Math.abs(progress - lastProgress) < 0.001) return;
    lastProgress = progress;

    // ── Phase 1: countdown (0 → 0.2) ──
    const phase1 = Math.min(1, progress / 0.2);
    if (countdown) {
      const seconds = Math.max(0, Math.floor(3 - phase1 * 3));
      const formatted = `00:00:0${seconds}`;
      countdown.textContent = formatted;
    }

    // Flame ignition
    if (flame) {
      const flameOpacity = progress > 0.1 ? Math.min(1, (progress - 0.1) / 0.1) : 0;
      flame.style.opacity = flameOpacity;
      if (flameOpacity > 0.5 && rocketSvg) rocketSvg.classList.add('ignited');
    }

    // ── Phase 2: liftoff (0.2 → 0.5) ──
    if (progress > 0.2 && progress <= 0.5) {
      const phase2 = (progress - 0.2) / 0.3;
      const translateY = lerp(0, -30, phase2); // -30vh
      const vhPx = window.innerHeight * 0.3 * phase2;

      if (rocketWrap) {
        rocketWrap.style.transform = `translateX(-50%) translateY(${translateY}vh)`;
      }
      // Trail grows from bottom
      if (trail) {
        trail.style.height = `${vhPx * 0.8}px`;
        trail.style.opacity = phase2;
      }
    }

    // ── Phase 3: acceleration (0.5 → 0.85) ──
    if (progress > 0.5 && progress <= 0.85) {
      const phase3 = easeInQuad((progress - 0.5) / 0.35);
      const translateY = lerp(-30, -90, phase3);
      const scale = lerp(1, 0.4, phase3);
      const altitude = Math.round(lerp(0, 420, phase3));

      if (rocketWrap) {
        rocketWrap.style.transform = `translateX(-50%) translateY(${translateY}vh) scale(${scale})`;
      }

      if (altitudeVal) altitudeVal.textContent = `${altitude} KM`;

      if (thrustBar) {
        const filled = Math.round(lerp(8, 10, phase3));
        const empty = 10 - filled;
        thrustBar.textContent = '█'.repeat(filled) + '░'.repeat(empty) + ` ${filled * 10}%`;
      }

      if (statusVal) statusVal.textContent = 'ASCENT';

      // Trail grows more
      if (trail) {
        const vhPx = window.innerHeight * (0.3 + phase3 * 0.6);
        trail.style.height = `${vhPx}px`;
      }
    }

    // ── Phase 4: exit (0.85 → 1) ──
    if (progress > 0.85) {
      const phase4 = (progress - 0.85) / 0.15;

      if (rocketWrap) {
        rocketWrap.style.opacity = 1 - phase4;
        rocketWrap.style.transform = `translateX(-50%) translateY(-95vh) scale(${lerp(0.4, 0.1, phase4)})`;
      }
      if (flame) {
        flame.style.opacity = 1 - phase4;
      }

      // Flash at the threshold
      if (progress > 0.87 && !flashFired && flashOverlay) {
        flashFired = true;
        flashOverlay.classList.add('active');
        setTimeout(() => flashOverlay.classList.remove('active'), 200);
        setTimeout(() => { flashFired = false; }, 2000);
      }

      if (altitudeVal) altitudeVal.textContent = '420 KM';
      if (statusVal) statusVal.textContent = 'ORBITAL';
    }

    // Reset flash guard on scroll back
    if (progress < 0.85) flashFired = false;

    // ── Narrative blocks ──
    const thresholds = [0.05, 0.38, 0.72];
    narrativeBlocks.forEach((block, i) => {
      if (progress >= thresholds[i]) {
        block.classList.add('is-visible');
      } else {
        block.classList.remove('is-visible');
      }
    });
  }

  window.addEventListener('scroll', updateLaunch, { passive: true });
  updateLaunch(); // initial call
}
