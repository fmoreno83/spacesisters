/**
 * CharacterSection — dynamic renderer from characters.json.
 * Builds HTML for each character entry and inserts into #character-sections.
 * Then sets up IntersectionObserver for entrance animations.
 */

function buildVisualEffect(char) {
  const id = char.effect;

  if (id === 'claudia') {
    return `
      <div class="char-visual" style="--char-color:${char.color}">
        <div class="wave-container">
          ${[1,2,3,4].map((i) => `
            <div class="wave-path">
              <svg viewBox="0 0 400 80" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0,40 C50,${20+i*8} 100,${60-i*5} 150,40 C200,${20+i*6} 250,${65-i*7} 300,40 C350,${18+i*9} 400,${55-i*6} 400,40"
                  stroke="${char.color}" stroke-width="1.5" fill="none" opacity="${0.3+i*0.15}"/>
              </svg>
            </div>
          `).join('')}
        </div>
        <span class="char-glyph">◈</span>
        <span class="char-glyph">⟁</span>
        <span class="char-glyph">▽</span>
        <span class="char-glyph">◉</span>
        <span class="char-glyph">⟃</span>
        <span class="char-glyph">▸</span>
        <div class="char-visual-hud hud-panel" style="clip-path:none">
          <span class="hud-data__label">PROTOCOLO</span>
          <span class="hud-data__value" style="color:${char.color};font-family:var(--font-mono);font-size:13px">CONTACT</span>
        </div>
      </div>`;
  }

  if (id === 'lucas-axiel') {
    return `
      <div class="char-visual" style="--char-color:${char.color}">
        <div class="argo-container">
          <!-- ARGO-9 SVG -->
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 160" width="120" height="160"
            fill="none" style="z-index:2;position:relative">
            <!-- Head -->
            <rect x="30" y="20" width="60" height="50" rx="6"
              fill="#0a1208" stroke="${char.color}" stroke-width="1.5"/>
            <!-- Antenna -->
            <line x1="60" y1="20" x2="60" y2="8" stroke="${char.color}" stroke-width="1.5"/>
            <circle cx="60" cy="6" r="4" fill="${char.color}" opacity="0.8"/>
            <!-- Eyes -->
            <ellipse cx="45" cy="42" rx="7" ry="7"
              fill="#0a1208" stroke="${char.color}" stroke-width="1.5" class="argo-eye"/>
            <ellipse cx="75" cy="42" rx="7" ry="7"
              fill="#0a1208" stroke="${char.color}" stroke-width="1.5" class="argo-eye"/>
            <!-- Eye pupils — glow -->
            <circle cx="45" cy="42" r="3" fill="${char.color}" opacity="0.8"/>
            <circle cx="75" cy="42" r="3" fill="${char.color}" opacity="0.8"/>
            <!-- Mouth line -->
            <line x1="44" y1="58" x2="76" y2="58" stroke="${char.color}" stroke-width="1" opacity="0.5"/>
            <!-- Body -->
            <rect x="22" y="75" width="76" height="60" rx="4"
              fill="#0a1208" stroke="${char.color}" stroke-width="1" opacity="0.8"/>
            <!-- Body panels -->
            <rect x="32" y="84" width="24" height="16" rx="2"
              stroke="${char.color}" stroke-width="0.8" opacity="0.5"/>
            <rect x="64" y="84" width="24" height="16" rx="2"
              stroke="${char.color}" stroke-width="0.8" opacity="0.5"/>
            <!-- Center indicator -->
            <circle cx="60" cy="112" r="8" stroke="${char.color}" stroke-width="1" opacity="0.6"/>
            <circle cx="60" cy="112" r="3" fill="${char.color}" opacity="0.7"/>
            <!-- Arms -->
            <rect x="6" y="80" width="12" height="40" rx="3"
              fill="#0a1208" stroke="${char.color}" stroke-width="1" opacity="0.7"/>
            <rect x="102" y="80" width="12" height="40" rx="3"
              fill="#0a1208" stroke="${char.color}" stroke-width="1" opacity="0.7"/>
            <!-- Legs -->
            <rect x="36" y="138" width="18" height="20" rx="3"
              fill="#0a1208" stroke="${char.color}" stroke-width="1" opacity="0.7"/>
            <rect x="66" y="138" width="18" height="20" rx="3"
              fill="#0a1208" stroke="${char.color}" stroke-width="1" opacity="0.7"/>
          </svg>
        </div>
        <!-- Terminal columns -->
        <div class="terminal-col terminal-col--left">
          <span class="terminal-line">&gt; init core_v2.7</span>
          <span class="terminal-line">&gt; patterns: alive</span>
          <span class="terminal-line">&gt; threat: nominal</span>
          <span class="terminal-line">&gt; mode: improvisation</span>
          <span class="terminal-line">&gt; _</span>
        </div>
        <div class="terminal-col terminal-col--right">
          <span class="terminal-line">LOG: 1847 entries</span>
          <span class="terminal-line">SIGNAL: active</span>
          <span class="terminal-line">LINK: lucas::argo9</span>
          <span class="terminal-line">STATUS: nominal</span>
          <span class="terminal-line">_</span>
        </div>
        <div class="char-visual-hud hud-panel" style="clip-path:none">
          <span class="hud-data__label">UNIDAD</span>
          <span class="hud-data__value" style="color:${char.color};font-family:var(--font-mono);font-size:13px">ARGO-9</span>
        </div>
      </div>`;
  }

  if (id === 'jorge-cuchete') {
    return `
      <div class="char-visual" style="--char-color:${char.color}">
        <div class="orbit-container">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" width="320" height="320"
            fill="none" style="position:relative;z-index:2">
            <!-- Central body — Sol / Júpiter -->
            <circle cx="160" cy="160" r="12" fill="${char.color}" opacity="0.6"/>
            <!-- Orbit 1 — innermost -->
            <g transform="rotate(-20 160 160)">
              <ellipse cx="160" cy="160" rx="70" ry="30" stroke="${char.color}" stroke-width="0.8" opacity="0.5"/>
              <g transform="translate(230, 160)" class="orbit-dot">
                <circle cx="0" cy="0" r="6" fill="${char.color}" opacity="0.9"/>
              </g>
            </g>
            <!-- Orbit 2 -->
            <g transform="rotate(15 160 160)">
              <ellipse cx="160" cy="160" rx="100" ry="45" stroke="${char.color}" stroke-width="0.8" opacity="0.35"/>
              <g transform="translate(260, 160)" class="orbit-dot">
                <circle cx="0" cy="0" r="7" fill="#E8EDF2" opacity="0.7"/>
              </g>
            </g>
            <!-- Orbit 3 — outermost -->
            <g transform="rotate(35 160 160)">
              <ellipse cx="160" cy="160" rx="138" ry="62" stroke="#F28B30" stroke-width="0.8" opacity="0.25"/>
              <g transform="translate(298, 160)" class="orbit-dot">
                <circle cx="0" cy="0" r="8" fill="#F28B30" opacity="0.6"/>
              </g>
            </g>
            <!-- Trajectory dashes -->
            <path d="M60 200 Q160 80 280 180"
              stroke="${char.color}" stroke-width="1" stroke-dasharray="8 5" opacity="0.4"
              class="orbit-trail"/>
          </svg>
        </div>
        <p class="orbit-equation">ΔV = √(GM/r) · cos(θ)</p>
        <div class="char-visual-hud hud-panel" style="clip-path:none">
          <span class="hud-data__label">DESTINO</span>
          <span class="hud-data__value" style="color:${char.color};font-family:var(--font-mono);font-size:13px">JÚPITER</span>
        </div>
      </div>`;
  }

  if (id === 'cands') {
    return `
      <div class="char-visual" style="--char-color:${char.color}">
        <div class="dashboard-grid">
          <!-- Fusion bar -->
          <div class="dash-panel">
            <span class="dash-label">FUSION CORE</span>
            <div class="dash-bar-track">
              <div class="dash-bar-fill" style="width:98%"></div>
            </div>
          </div>
          <!-- Radar -->
          <div class="dash-panel" style="display:flex;flex-direction:column;align-items:center">
            <span class="dash-label">SIGNAL RADAR</span>
            <div class="dash-radar">
              <svg viewBox="0 0 60 60" width="60" height="60" xmlns="http://www.w3.org/2000/svg" fill="none">
                <circle cx="30" cy="30" r="28" stroke="${char.color}" stroke-width="0.8" opacity="0.3"/>
                <circle cx="30" cy="30" r="18" stroke="${char.color}" stroke-width="0.8" opacity="0.5"/>
                <circle cx="30" cy="30" r="8" stroke="${char.color}" stroke-width="0.8" opacity="0.7"/>
                <line x1="30" y1="30" x2="30" y2="2" stroke="${char.color}" stroke-width="1.5" opacity="0.8" class="radar-sweep"/>
                <defs>
                  <radialGradient id="radar-trail" cx="50%" cy="0%" r="100%">
                    <stop offset="0%" stop-color="${char.color}" stop-opacity="0.3"/>
                    <stop offset="100%" stop-color="${char.color}" stop-opacity="0"/>
                  </radialGradient>
                </defs>
                <path d="M30,30 L30,2 A28,28,0,0,1,30,2 Z" fill="url(#radar-trail)" class="radar-sweep"/>
              </svg>
            </div>
          </div>
          <!-- Gravity ring -->
          <div class="dash-panel" style="display:flex;flex-direction:column;align-items:center">
            <span class="dash-label">GRAVITY</span>
            <span class="dash-stream-val" data-stream-val data-min="96" data-max="99">98%</span>
          </div>
          <!-- Signal line chart -->
          <div class="dash-panel">
            <span class="dash-label">SEÑAL BRUTA</span>
            <svg class="dash-linechart" viewBox="0 0 120 40" height="40"
              xmlns="http://www.w3.org/2000/svg" fill="none">
              <polyline points="0,30 20,22 40,28 60,10 80,24 100,18 120,26"
                stroke="${char.color}" stroke-width="1.5" opacity="0.8"/>
              <polyline points="0,34 20,30 40,32 60,20 80,29 100,25 120,31"
                stroke="${char.color}" stroke-width="0.5" opacity="0.3"/>
            </svg>
          </div>
          <!-- Streaming values -->
          <div class="dash-panel" style="grid-column:1/-1">
            <span class="dash-label">FRECUENCIA</span>
            <span class="dash-stream-val" data-stream-val data-min="4219" data-max="4287"
              style="font-size:1.5rem">4251 MHz</span>
          </div>
        </div>
      </div>`;
  }

  if (id === 'macs') {
    return `
      <div class="char-visual" style="--char-color:${char.color}">
        <div class="visor-container">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 280" width="280" height="280"
            fill="none" style="position:relative;z-index:2">
            <!-- Outer ring -->
            <circle cx="140" cy="140" r="126" stroke="${char.color}" stroke-width="1.5" opacity="0.6"/>
            <!-- Inner ring -->
            <circle cx="140" cy="140" r="100" stroke="${char.color}" stroke-width="1" opacity="0.9"/>
            <!-- Crosshair -->
            <line x1="140" y1="40" x2="140" y2="80" stroke="${char.color}" stroke-width="1" opacity="0.7"/>
            <line x1="140" y1="200" x2="140" y2="240" stroke="${char.color}" stroke-width="1" opacity="0.7"/>
            <line x1="40" y1="140" x2="80" y2="140" stroke="${char.color}" stroke-width="1" opacity="0.7"/>
            <line x1="200" y1="140" x2="240" y2="140" stroke="${char.color}" stroke-width="1" opacity="0.7"/>
            <!-- Inner crosshair -->
            <line x1="140" y1="80" x2="140" y2="118" stroke="${char.color}" stroke-width="0.8" opacity="0.4"/>
            <line x1="140" y1="162" x2="140" y2="200" stroke="${char.color}" stroke-width="0.8" opacity="0.4"/>
            <line x1="80" y1="140" x2="118" y2="140" stroke="${char.color}" stroke-width="0.8" opacity="0.4"/>
            <line x1="162" y1="140" x2="200" y2="140" stroke="${char.color}" stroke-width="0.8" opacity="0.4"/>
            <!-- Center reticle -->
            <circle cx="140" cy="140" r="22" stroke="${char.color}" stroke-width="1" opacity="0.8"/>
            <circle cx="140" cy="140" r="4" fill="${char.color}" opacity="0.6"/>
            <!-- Cardinal ticks -->
            ${[0,45,90,135,180,225,270,315].map((deg) => {
              const rad = (deg - 90) * Math.PI / 180;
              const x1 = 140 + 120 * Math.cos(rad);
              const y1 = 140 + 120 * Math.sin(rad);
              const x2 = 140 + 128 * Math.cos(rad);
              const y2 = 140 + 128 * Math.sin(rad);
              return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${char.color}" stroke-width="1.5" opacity="0.6"/>`;
            }).join('')}
            <!-- Distant Jupiter dot -->
            <circle cx="140" cy="112" r="8" fill="#8A4B2A" opacity="0.5"/>
            <circle cx="140" cy="112" r="12" stroke="#F28B30" stroke-width="0.5" opacity="0.3"/>
          </svg>
          <!-- HUD labels around visor -->
          <span class="visor-label visor-label--top">PITCH 0.0°</span>
          <span class="visor-label visor-label--left" style="transform:translateY(-50%) rotate(-90deg)">YAW 0.0°</span>
          <span class="visor-label visor-label--right" style="transform:translateY(-50%) rotate(90deg)">ROLL 0.0°</span>
        </div>
        <!-- Heartline below visor -->
        <div style="position:absolute;bottom:18%;left:50%;transform:translateX(-50%)">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 40" width="220" height="40" fill="none">
            <polyline class="heartline-path"
              points="0,20 70,20 84,8 90,32 96,8 102,20 220,20"
              stroke="${char.color}" stroke-width="1.5" opacity="0.7"/>
          </svg>
        </div>
        <div class="char-visual-hud hud-panel" style="clip-path:none">
          <span class="hud-data__label">CONTROL</span>
          <span class="hud-data__value" style="color:${char.color};font-family:var(--font-mono);font-size:13px">MANUAL</span>
        </div>
      </div>`;
  }

  if (id === 'elias') {
    return `
      <div class="char-visual" style="--char-color:${char.color}">
        <div class="document-container">
          <div class="doc-sheet">
            <div class="doc-line"></div>
            <div class="doc-line"></div>
            <div class="doc-line"></div>
            <div class="doc-line"></div>
            <div class="doc-line"></div>
            <div class="doc-line"></div>
            <div class="doc-line"></div>
            <div class="doc-line"></div>
            <!-- Stamp -->
            <svg class="doc-stamp" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"
              fill="none" width="80" height="80">
              <circle cx="40" cy="40" r="36" stroke="${char.color}" stroke-width="2" opacity="0.7"/>
              <circle cx="40" cy="40" r="28" stroke="${char.color}" stroke-width="0.8" opacity="0.4"/>
              <text x="40" y="38" font-family="'IBM Plex Mono',monospace" font-size="8"
                fill="${char.color}" text-anchor="middle" opacity="0.8" letter-spacing="1">CLASIF.</text>
              <text x="40" y="50" font-family="'IBM Plex Mono',monospace" font-size="9"
                fill="${char.color}" text-anchor="middle" font-weight="500" letter-spacing="0.5">RATIF.</text>
            </svg>
            <!-- Signature SVG -->
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 30" width="120" height="30"
              fill="none" style="margin-top:8px">
              <path d="M10,20 C20,8 30,24 45,16 C55,10 62,22 75,16 C84,12 95,20 110,15"
                stroke="${char.color}" stroke-width="1" opacity="0.5"/>
            </svg>
          </div>
          <!-- Floating annotations -->
          <p class="doc-annotation" style="top:28%;left:6%">Art. 14</p>
          <p class="doc-annotation" style="top:50%;right:5%">§ 3.2</p>
          <p class="doc-annotation" style="bottom:22%;left:10%">cláusula adicional</p>
        </div>
        <div class="char-visual-hud hud-panel" style="clip-path:none">
          <span class="hud-data__label">UPTIME</span>
          <span class="hud-data__value" style="color:${char.color};font-family:var(--font-mono);font-size:13px">100%</span>
        </div>
      </div>`;
  }

  if (id === 'nanin') {
    return `
      <div class="char-visual" style="--char-color:${char.color}">
        <!-- Júpiter lateral -->
        <div class="nanin-jupiter" aria-hidden="true"></div>
        <!-- Viewport window frame -->
        <div class="nanin-window" aria-hidden="true"></div>
        <!-- Coffee cup -->
        <div class="coffee-cup" aria-hidden="true">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 70" width="60" height="70" fill="none">
            <!-- Steam -->
            <path class="steam-path" d="M24,18 C22,12 26,8 24,2" stroke="${char.color}" stroke-width="1.5" stroke-linecap="round" opacity="0.6"/>
            <path class="steam-path" d="M30,16 C28,10 32,6 30,0" stroke="${char.color}" stroke-width="1.5" stroke-linecap="round" opacity="0.6"/>
            <path class="steam-path" d="M36,18 C34,12 38,8 36,2" stroke="${char.color}" stroke-width="1.5" stroke-linecap="round" opacity="0.6"/>
            <!-- Cup body -->
            <rect x="10" y="24" width="40" height="30" rx="6"
              fill="#0d0a08" stroke="${char.color}" stroke-width="1.5"/>
            <!-- Liquid surface -->
            <rect x="12" y="26" width="36" height="8" rx="4" fill="${char.color}" opacity="0.25"/>
            <!-- Handle -->
            <path d="M50,32 Q62,32 62,40 Q62,48 50,48"
              stroke="${char.color}" stroke-width="1.5" fill="none"/>
            <!-- Saucer -->
            <ellipse cx="30" cy="58" rx="26" ry="6"
              stroke="${char.color}" stroke-width="1" opacity="0.5"/>
          </svg>
          <!-- Floating particles -->
          <div class="coffee-particle"></div>
          <div class="coffee-particle"></div>
          <div class="coffee-particle"></div>
          <div class="coffee-particle"></div>
        </div>
        <div class="char-visual-hud hud-panel" style="clip-path:none">
          <span class="hud-data__label">CAFÉ N.º</span>
          <span class="hud-data__value" style="color:${char.color};font-family:var(--font-mono);font-size:13px">847</span>
        </div>
      </div>`;
  }

  // Fallback
  return `<div class="char-visual" style="--char-color:${char.color}"></div>`;
}

function buildCharacterSection(char) {
  const section = document.createElement('section');
  section.className = 'char-section';
  section.dataset.character = char.id;
  section.style.setProperty('--char-color', char.color);

  section.innerHTML = `
    <div class="char-section__visual" data-character-effect="${char.effect}">
      ${buildVisualEffect(char)}
    </div>
    <div class="char-section__text">
      <span class="char-section__chapter hud-label">// Capítulo ${char.chapter}</span>
      <h2 class="char-section__name">${char.name}</h2>
      <p class="char-section__role">${char.role}</p>
      <blockquote class="char-section__quote">${char.quote}</blockquote>
      <p class="char-section__micro">${char.micro}</p>
      <div class="char-section__data-grid">
        ${char.data.map((d) => `
          <div class="char-section__data-item">
            <span class="char-data-label">${d.label}</span>
            <span class="char-data-value">${d.value}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  return section;
}

function observeCharacterSections(sections) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const section = entry.target;
        section.classList.add('is-visible');
        const visual = section.querySelector('.char-section__visual');
        if (visual) visual.classList.add('is-visible');
        observer.unobserve(section);
      }
    });
  }, { threshold: 0.2, rootMargin: '0px 0px -80px 0px' });

  sections.forEach((s) => observer.observe(s));
}

function startStreamingValues() {
  const streamEls = document.querySelectorAll('[data-stream-val]');
  if (!streamEls.length) return;

  setInterval(() => {
    streamEls.forEach((el) => {
      const min = parseInt(el.dataset.min, 10);
      const max = parseInt(el.dataset.max, 10);
      const val = min + Math.floor(Math.random() * (max - min + 1));
      const suffix = el.textContent.replace(/[\d.]+/, '').trim();
      el.textContent = val + (suffix ? ' ' + suffix : '');
    });
  }, 800);
}

export async function initCharacterSections() {
  const container = document.getElementById('character-sections');
  if (!container) return;

  try {
    const res = await fetch('data/characters.json');
    const characters = await res.json();

    const sections = characters.map(buildCharacterSection);
    sections.forEach((s) => container.appendChild(s));

    // Brief layout tick so DOM is painted
    requestAnimationFrame(() => {
      observeCharacterSections(sections);
      startStreamingValues();
    });
  } catch (err) {
    console.error('Failed to load characters.json:', err);
  }
}
