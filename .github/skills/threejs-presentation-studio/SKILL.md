---
name: threejs-presentation-studio
description: Turn an approved slide storyboard or presentation brief into a visually cohesive, animated and interactive Three.js HTML presentation, including scene design, camera, responsive slide UI, motion, reduced-motion, performance, offline export and QA. Use when building, adapting or polishing a 3D slide deck or when rendering output from presentation-story-architect.
compatibility: GitHub Copilot agent mode or CLI; JavaScript, Three.js, browser, Node.js syntax checks and optional Python offline bundling.
---

# Three.js Presentation Studio

Build a **presentable HTML experience**, not a static image collection or a generic WebGL demo. The narrative comes first; 3D scenes and animation must make it easier for the audience to understand, remember, or interrogate an assertion.

This skill works without a storyboard, but when one exists, read it before writing any code. The companion `../presentation-story-architect/SKILL.md` produces the preferred contract (`storyboard.md`). For this repository, inspect `dist/app.js`, `dist/style.css`, `dist/index.html` and the build script before changing anything. Do not impose this deck's paper/low-poly aesthetic on other presenters.

## Core rules

1. **Protect the assertion.** Preserve the approved slide title, the central claim, evidence qualifications and speaker meaning. Suggest changes to the story architect / speaker rather than quietly rewriting them.
2. **Style is a decision, not a default.** Confirm or infer the intended audience, atmosphere and art direction; offer 2–3 visual directions if genuinely open. Low-poly, paper sculpture, diagrams, voxel, archival photography, clean vector 3D or custom shaders are all possible.
3. **Design a visual system before scene-by-scene improvisation.** Define typography, palette, camera grammar, scale, geometry language, lighting, motion grammar and whitespace. Keep the assertions readable at a distance.
4. **Animate causality.** Each movement should reveal a transition, trade-off, process, relationship or uncertainty. An idle rotation is not an explanation.
5. **Use independent, repeatable scene state.** A user must be able to navigate backward, replay, pause, or return to a deep link without seeing leftovers from another slide.
6. **Interactivity has a purpose.** Presenter controls should reveal alternatives or stages; they must not hijack keyboard navigation or trap focus.
7. **Respect reduced motion and missing WebGL.** `prefers-reduced-motion` must produce a meaningful stable frame; retain readable text and navigation if 3D fails.
8. **Deliver HTML.** Default to editable HTML/CSS/JS source plus a **standalone/offline HTML** build when requested. Do not force a Vite/React stack on a simple presentation.
9. **Validate before claiming completion.** Test syntax, assets, transitions, interaction, export, responsive layout, and at least one actual browser rendering whenever available.

## End-to-end workflow

### 1. Inspect the input and current implementation

If present, read `storyboard.md`; otherwise extract a provisional assertion list from the brief or existing deck. If the claim layer is chaotic, offer `presentation-story-architect` as the right first tool. Don't block someone who explicitly wants a visual prototype.

In an existing repo, first inspect README, source files, script entrypoints, build/export workflow and the latest branch; do not overwrite an existing working experience. Record acceptance criteria and the editing surface.

### 2. Make a visual-direction brief

Use `assets/visual-direction-template.md`. Resolve:
- Art direction and inspiration (but no unauthorized copying).
- On-screen type scale, text density, safe margins, palette and contrast.
- 3D composition: what sits behind/alongside the assertion; camera behavior; scene transitions.
- Motion: what changes, the reason for change, pace, repeatability, pause, reduced-motion final state.
- Interactions: clickable choices, timeline beats, hover/drag, presenter controls, and keyboard.
- Asset inventory: licensed imagery, locally stored fonts (respect licensing), models, attributions.
- Delivery: locally editable source, standalone HTML, target browsers and offline constraints.

For each slide, propose **up to three coherent visual metaphors** only when the mapping is genuinely unclear. Explain which would communicate the point most accurately. Authentic photo, readable diagram, or well-chosen plain type can be better than 3D.

### 3. Implement a small, reusable runtime

See `references/rendering-architecture.md`. Prefer a single active Three.js scene with slide-specific scene controllers rather than a separate uncontrolled RAF per slide.

Minimum responsibilities:
- Slide data model (ID, title, claim, notes, evidence, scene key).
- Render loop using delta time, time cap, pixel-ratio cap and resize handling.
- A clean `build(sceneKey)` / `teardown()` lifecycle that disposes GPU resources.
- One camera/composition policy, with exceptions when justified.
- Keyboard navigation, accessible buttons, hash links / URL restoration, notes and presentation mode.
- Error handling and readable content without WebGL.
- Scene controllers with `animate(dt)`, optional `replay()`, `pause()`, `nextBeat()` or comparable capabilities.

Use `assets/scene-module-template.js` as a **copyable example**, adapting it to the actual runtime contract. Prefer reusable geometry helpers and scene-specific functions. Do not allocate textures, geometries, shaders or event listeners on every animation frame.

### 4. Build meaningful scenes in narrative order

For each scene:
1. Restate the **assertion** and what the viewer should notice.
2. Sketch the **static composition** and its key labels.
3. Define initial, intermediate and final states.
4. Map each motion/interactivity beat to a fact, causal step, comparison or prediction.
5. Implement geometry, lighting, camera framing and animation with sensible scale.
6. Preserve title and speaker notes; don't hide the argument inside decorative props.
7. Check that the final still frame communicates the claim without movement.

A 3D animation is often a model of an idea, not a claim to simulate reality. Distinguish **historical artifact**, **illustrative model**, **live demo** and **forecast** in captions/notes.

### 5. Refine choreography and slide transitions

See `references/animation-and-interaction.md` for timings, stage controls, drag navigation, keyboard and accessibility. Favor a hierarchy: one primary motion, optional secondary detail, then rest. Excessive independent movement makes a presentation hard to narrate.

When the speaker is controlling the story, prefer **pause/replay/advance-beat** to purely time-locked animation. Make repeated visits deterministic and avoid resuming the previous slide's half-completed state unexpectedly.

### 6. Produce and validate the HTML artifact

Prefer source files in a clear editable structure. If adapting this repository:
- `dist/index.html` is the shell.
- `dist/style.css` is the responsive/editorial layer.
- `dist/app.js` holds the slide data, lifecycle and most geometry.
- `dist/wardley-scene.js` and `dist/sdk-bugs-scene.js` show scene modules.
- `dist/dithering.js` provides an optional postprocess; it is **not a required aesthetic**.
- `build-single.py` inlines dependencies into `dist/presentation.html`.
- `.github/workflows/build-standalone.yml` owns automatic export.

**Important:** this repo's offline builder uses exact string replacements for known module imports. Adding a scene module requires updating the builder and any JavaScript-check step in the workflow. Always check that the generated offline HTML actually works without a network connection. Never edit only `dist/presentation.html`; it is generated.

Suggested checks here (adjust to modified files):

```sh
node --input-type=module --check < dist/app.js
node --input-type=module --check < dist/wardley-scene.js
node --input-type=module --check < dist/sdk-bugs-scene.js
python3 build-single.py
python3 -m http.server 8080 --directory dist
```

Perform browser QA against both the development page and built offline page. Test **all slides**, keyboard controls, buttons, replay, reverse navigation, reduced motion, narrow screens and WebGL failure if possible. See `references/rendering-architecture.md`.

### 7. Present a useful handoff

Deliver links/paths for editable source and standalone HTML, usage instructions, asset/source credits, what was tested and what was *not*, performance caveats, and a short mapping from storyboard IDs to visual scenes. If implementation deviates from the speaker-approved narrative, flag it as needing review.

## Reference scenes, not aesthetic mandates

The current GitHub Copilot SDK presentation has several useful worked patterns:

- **Moving staircase**: recurring visual thesis, slow loop with pause.
- **ENIAC cinema**: archival photograph contextualized by a scene; don't confuse representation with the original artifact.
- **Apollo loop**: four distinct messages and explicit sequential animation beats; analogy with caveat.
- **Lessons from the field**: interactive sub-scenes controlled step by step by presenter.
- **Deterministic rules / stochastic work**: a policy gate; an allowed action is not proof of correctness.
- **SDK cube with bugs**: tactile metaphor, user can ship/patch/replay; not a measured defect rate.
- **Wardley evolution**: temporal build-up; red dashed future path is a prediction, not historical fact.

Learn the *methods*, not the subject, captions, palette or specific camera numbers.

## Common failure modes

- Starting from three.js samples rather than from the main claim.
- Packing every feature into the scene to look impressive.
- Rewriting a nuanced prediction as inevitable progress.
- CSS/3D overlap that obscures the title on projectors or phones.
- Animation logic tied to wall clock so replay is nondeterministic.
- Duplicated render loops, uncleaned event listeners and GPU memory leaks.
- User controls with no visible effect or a hidden keyboard trap.
- Claiming "standalone offline" while fetching a CDN font, texture or script.
- Editing generated HTML while leaving source and build broken.
- Calling an attractive scene done without testing it in a browser.

**Definition of done:** The story remains clear in static mode; motion clarifies it; controls are predictable; HTML opens reliably; source remains maintainable.
