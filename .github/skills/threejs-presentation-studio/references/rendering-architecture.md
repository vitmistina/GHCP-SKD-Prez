# HTML / Three.js presentation architecture and delivery

This document is deliberately **framework-agnostic**: use the minimum stack required by the deliverable. Plain HTML, CSS and ES modules are often enough. A build tool is acceptable when needed, but do not add one merely for fashion.

## Suggested separation

- **Story content:** serializable slide records (ID, title, thesis, sources, notes, scene key, beat labels).
- **HTML layer:** semantic title, annotation, notes, buttons, links, chapter/index UI and fallback.
- **Scene layer:** geometries, labels, lights, materials and scene-local controller.
- **Runtime:** camera, renderer, render loop, slide navigation, transitions, resize, disposal, input arbitration.
- **Packaging:** local dependencies, asset attribution, offline bundling, checks.

A one-file editable prototype may be justified, but a large deck benefits from separate scene modules. Keep the **source** authoritative, not the inlined HTML artifact.

## Scene contract

An illustrative scene factory can receive:
`{ THREE, root, mesh, box, ball, line, textSprite, reduced, ...theme }`.

It should return, as applicable:
- `animate(dt)`: move existing objects only; use bounded delta time.
- `togglePause()`: return the updated paused state.
- `replay()`: restore the initial timeline/state deterministically.
- `nextBeat()`: advance to a meaningful moment.
- `dispose()`: clear any scene-owned timers/listeners/custom resources not traversed by central teardown.

This is a **pattern**, not a universal API. Inspect the actual host. In the current repository, `createWardley` and `createSdkBugsScene` follow related contracts but differ in controls. The host owns the render loop.

## Performance budget and memory hygiene

- One `requestAnimationFrame` loop. Compute `dt = Math.min(0.05, (now - previous) / 1000)` or similar to avoid huge jumps after backgrounding.
- Limit `devicePixelRatio` (the current deck uses at most 2; lower on slow devices if necessary).
- Reuse geometries/materials when practical; be especially wary of per-object edge outlines and per-label canvas textures.
- Create once per slide, animate transforms and existing buffer ranges; don't create meshes per frame.
- On scene change, dispose geometries, materials, texture maps, offscreen targets and special resources. Avoid double-disposing shared resources; document ownership.
- Keep scene controllers off global keyboard listeners when the host can route events centrally.
- Resize renderer and update camera projection/aspect when viewport changes.
- Respect device limits; prefer deliberate detail and composition over polygon volume.
- Verify measured smoothness, but don't invent FPS numbers in documentation.

## Presentation UI / layout

Keep assertion title, source labels and action controls in accessible HTML unless in-scene labels are essential to the visualization. Use scalable type, appropriate contrast and safe margins at 16:9 and tall/narrow aspect ratios. Use CSS container queries or media queries, avoid text over a busy mesh, and prevent clipping at 200% zoom.

Useful controls:
- Arrow keys / Space to navigate, with sensible handling of nested interactive beats.
- Prev/Next buttons, chapter overview, slide counter, fullscreen toggle.
- Speaker notes and deep links to specific slides.
- Pause/replay and optional step/choice controls per scene.
- Pointer drag to examine a model only where it serves understanding.

Do not intercept arrow keys when focus is on an input, slider, native control, notes, dialog or selection. Use buttons with labels, visible focus, and appropriate ARIA state. Make a chapter dialog dismissible by Escape and focus restoration. Keep the visual canvas `aria-label` descriptive; don't rely on it as the only carrier of content.

## Motion and fallback

Honor `matchMedia('(prefers-reduced-motion: reduce)')`. Use a **meaningful completed state**, not a half-hidden first frame. Consider exposing a manual advance control even when automatic motion is disabled. When WebGL creation fails, preserve text, notes, navigation and usable interactions; a 2D projection is an optional enhancement. Test resource failure visibly rather than swallowing errors.

## Packaging: development HTML versus offline HTML

Development source might reference:
- `index.html` → `style.css`
- `index.html` → `app.js` (type module)
- `app.js` → local Three.js module and local scene modules
- Local licensed fonts and image assets

A single **offline HTML** must embed or inline all of those dependencies, including assets referenced from JS or CSS. Validate by disconnecting network and opening the exported file with a `file://` URL, not only over localhost. If the deck requires an HTTP server for development, say so.

### Repository-specific implementation

In `GHCP-SKD-Prez`:
1. Editable source is `dist/index.html`, `dist/app.js`, `dist/style.css`, other `dist/*.js`, and `dist/assets`.
2. `build-single.py` reads these and inlines known JS modules, Three.js, fonts and images to `dist/presentation.html`.
3. The replacement strings are **exact imports**. A new module import will not inline itself unless the builder is changed. Treat unresolved imports / URLs in generated HTML as errors.
4. The workflow `.github/workflows/build-standalone.yml` re-generates offline HTML on specified source changes. Add new source paths to its trigger and syntax checks; do not add a second workflow that also writes the same output.
5. A source-only docs/skills change should **not** invoke a new deck build or alter the deck's visual content.

The existing `dist/presentation.html` is several megabytes because it embeds images, fonts and Three.js. Do not accidentally duplicate these payloads for each slide.

## Practical QA matrix

| Area | Minimum proof |
| --- | --- |
| Story | Every slide title still asserts the approved point |
| Syntax | `node --input-type=module --check < file.js` for each edited JS module |
| Rendering | First, middle and last slide; preferably all scenes in a browser |
| Controls | Keyboard and buttons, pause/replay/next beat, reverse navigation |
| Repeatability | Leave, return, replay; no stale state or extra listeners |
| Accessibility | Reduced-motion static state, focus, text contrast, usable navigation without WebGL |
| Responsive | 16:9 projector, laptop, narrow mobile viewport, zoom |
| Export | Generated HTML opens with network disabled and no missing assets |
| Integrity | Files used by bundler included in checks/workflow, generated artifact matches source |

Automate screenshots and browser checks when Playwright or another suitable browser tool is available. When not available, report the gap precisely; do not claim a full visual test because a syntax checker passed.
