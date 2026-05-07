# Space Sisters — Odisea VII

Una novela gráfica interactiva de ciencia ficción humana. La historia de cómo un grupo de amigos lanzó la primera misión permanente a las lunas de Júpiter.

## Arrancar en local

Los módulos ES6 requieren servir los archivos desde un servidor HTTP:

```bash
cd space-sisters
python3 -m http.server 8000
# Abre http://localhost:8000
```

O con Node:

```bash
npx serve .
```

Abrir directamente `index.html` via `file://` no funcionará (bloqueo CORS en módulos).

---

## Estructura del proyecto

```
space-sisters/
├── index.html              # Entry point — HTML completo ensamblado
├── styles/
│   ├── tokens.css          # Variables CSS: paleta, tipografía, espaciado
│   ├── base.css            # Reset, body, tipografía global
│   ├── hud.css             # Sistema de overlays HUD reutilizable
│   ├── effects.css         # Grain, vignette, glow, parallax utilities
│   └── components.css      # Estilos por componente (Hero, Launch, Stubs)
├── scripts/
│   ├── main.js             # Entry point JS, inicializa todo
│   ├── lenis-init.js       # Smooth scroll (Lenis CDN)
│   ├── observers.js        # IntersectionObserver helpers
│   ├── hero.js             # Hero — animación de entrada
│   └── launch.js           # Launch — scroll-driven rocket animation
├── components/
│   ├── hero.html           # Hero partial (referencia)
│   ├── launch.html         # Launch partial (referencia)
│   └── stubs.html          # Stubs v2 (referencia)
├── assets/
│   ├── logos/              # SVG procedurales (main-logo, badge, monogram)
│   ├── ui/                 # SVG UI (hud-corners, orbit-lines, grid, reticle)
│   ├── textures/           # grain.svg, scanlines.svg
│   └── characters/         # Vacío — ver README dentro
└── data/
    └── characters.json     # Datos de los 8 personajes
```

---

## Estado de la v1

### Terminado

- [x] Esqueleto completo del proyecto (carpetas, tokens, sistema base)
- [x] Design tokens CSS completos
- [x] Sistema HUD reutilizable (`.hud-panel`, `.hud-corner-*`, `.hud-label`, `.hud-line`, `.hud-data`)
- [x] Efectos globales (grain, vignette, glow utilities, flash overlay)
- [x] **Hero Scene** — animación de entrada cinematográfica completa
- [x] **Launch Sequence** — scroll-driven: countdown, cohete, llama, trail, narrativa
- [x] 8 stubs de personaje con colores individuales y fade-in
- [x] Todos los SVG placeholder (logos, UI, texturas)
- [x] `data/characters.json` con los 8 personajes
- [x] Smooth scroll via Lenis
- [x] Mobile first (funciona desde 375px)

### Pendiente — v2

- [ ] CharacterSection × 8 (Nanin, Macs, Cands, Claudia, Axiel, Lucas, Jorge/Cuchete, Elias)
- [ ] MissionPanel — línea de tiempo de la misión
- [ ] JupiterArrival — escena de llegada
- [ ] CreditsScene — créditos finales
- [ ] Imágenes de personajes reales (ver `assets/characters/README.md`)
- [ ] Audio ambiental (opcional)
- [ ] Señal Alienígena — sección interactiva de patrones emocionales
- [ ] ARGO-9 antes/después — slider comparativo

---

## Cómo reemplazar los SVG placeholder

Todos los SVG en `assets/` están marcados con `<desc>data-placeholder=true</desc>`.

Para reemplazar:
1. Sustituye el archivo SVG por tu versión final.
2. El HTML referencia los archivos por ruta (`src="assets/logos/main-logo.svg"`), así que no necesitas tocar el HTML.
3. Si el SVG está inlineado en el HTML, busca `data-placeholder=true` en `index.html`.

---

## Cómo añadir imágenes de personajes

1. Exporta el retrato en PNG, 800×1000px mínimo (ratio 4:5).
2. Nómbralo con el ID del personaje: `nanin.png`, `macs.png`, etc.
3. Colócalo en `assets/characters/`.
4. Actualiza `data/characters.json` → campo `"image": "assets/characters/nanin.png"`.
5. El componente CharacterSection (v2) lo tomará automáticamente.

---

## Paleta de colores

| Token              | Valor     | Uso                          |
|--------------------|-----------|------------------------------|
| `--space-black`    | `#05070B` | Fondo principal              |
| `--jupiter-amber`  | `#F28B30` | Energía, acción, Júpiter     |
| `--deep-cyan`      | `#33D1FF` | Tecnología, datos, HUD       |
| `--nebula-white`   | `#E8EDF2` | Texto principal              |
| `--rust-copper`    | `#8A4B2A` | Detalles cálidos secundarios |
| `--plasma-violet`  | `#8D63FF` | Nebula, misterio             |

---

## Tipografía

| Familia        | Uso             | Pesos         |
|----------------|-----------------|---------------|
| Space Grotesk  | Títulos/Display | 300, 700, 800 |
| IBM Plex Mono  | HUD, mono, datos| 300, 400, 500 |
| Inter          | Cuerpo de texto | 300, 400, 500 |
