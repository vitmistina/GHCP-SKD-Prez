# Two complementary Copilot skills for presentation making

These are **project-scoped GitHub Copilot Agent Skills**, not a pair of slide-generation prompts. They live in `.github/skills/` and can be loaded by supported Copilot agents according to task relevance. See [GitHub's Agent Skills documentation](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/add-skills).

## Start here

| Goal | Skill | First artifact |
| --- | --- | --- |
| Find and edit the story | [Presentation Story Architect](../.github/skills/presentation-story-architect/SKILL.md) | `storyboard.md` |
| Turn a story into animated 3D HTML | [Three.js Presentation Studio](../.github/skills/threejs-presentation-studio/SKILL.md) | `visual-direction.md`, then editable HTML + optional offline export |

**Recommended order:** interview → thesis → two or three narrative spines → headline-only sequence → human cuts/reordering → challenge and research → canonical storyboard → visual direction → scenes and motion → browser checks → standalone HTML.

This is an *iterative* process, not a waterfall. A visual prototype can spark a better argument; the story skill should then update the storyboard rather than pretending the first version was final.

## A natural way to use them

Open this repository in VS Code with Copilot agent mode or use another Copilot interface supporting project skills.

**Conversation 1, the argument**

> Use the presentation-story-architect skill. I'm presenting to engineering managers for 25 minutes. Interview me in short rounds and challenge my assumptions. Begin with the central point, then propose competing narrative spines. Do not generate slides yet. We'll iteratively prune slide titles and one-sentence claims, verify important assertions, and keep the canonical result in storyboard.md.

**Conversation 2, the visual system**

> Use the threejs-presentation-studio skill on storyboard.md. Start with 2–3 art directions and a scene concept for each assertion. We want an interactive 16:9 Three.js presentation as editable HTML/CSS/JS, with keyboard navigation, speaker notes, meaningful animation, pause/replay, reduced-motion fallback, and a standalone offline HTML. Do not rewrite the approved claims without raising it.

**One-shot prototype**

> Use threejs-presentation-studio to prototype slides S03 and S04 only, using the current storyboard. Mark provisional visual choices. Don't change unrelated slides.

Copilot may load skills automatically from their descriptions; naming a skill explicitly removes ambiguity about the intended workflow.

## What the story skill actually hands over

Use [the storyboard template](../.github/skills/presentation-story-architect/assets/storyboard-template.md). Stable slide IDs, titles, one-sentence assertions, claim status, qualification, evidence, notes and optional visual intentions are the contract. The agent who creates visuals should not strengthen a `PREDICTION` into a `FACT`, or turn a staged `ANALOGY` into an apparently live demo.

Check the document structure with:

```sh
python3 .github/skills/presentation-story-architect/scripts/validate_storyboard.py storyboard.md
# When every slide has been reviewed and is ready for translation:
python3 .github/skills/presentation-story-architect/scripts/validate_storyboard.py storyboard.md --strict
```

The script checks structural readiness, not the truth of the claims. Citation verification remains an editorial task.

## Reuse in a different repository

Copy **both** skill folders to that repository's `.github/skills/`. Do not copy this project's entire presentation, inlined Three.js distribution, photography, custom fonts, or content unless you have appropriate rights and actually want them. Skills reference this repository as a *worked example*, not a required dependency. Update implementation notes to reflect the destination repo.

An independent new presentation can choose a different palette, art style, design system, or narrative framework. The only deliberate preference is for strong assertions, intentional motion and an editable canonical source.

## This repository: useful code to inspect

- `dist/app.js`: slide data, scene controller, global render loop and presentation controls.
- `dist/wardley-scene.js`: model-driven staged animation and optional stepping.
- `dist/sdk-bugs-scene.js`: small interactive low-poly scene with ship, patch and replay.
- `dist/dithering.js`: a stylistic option, **not a required effect**.
- `dist/index.html` and `dist/style.css`: HTML layer, responsive composition and controls.
- `build-single.py`: produces `dist/presentation.html` for offline playback.
- `.github/workflows/build-standalone.yml`: the **single** build workflow for the generated HTML.

This existing presentation illustrates the techniques (e.g., Apollo signal loop, low-poly Wardley metaphor, a deliberately buggy SDK cube). Its topical thesis and art direction are **not** default inputs for colleagues' presentations.

## Running and reviewing the current deck

```sh
python3 -m http.server 8080 --directory dist
# Open http://localhost:8080
node --input-type=module --check < dist/app.js
python3 build-single.py
```

Use the browser for the real test: cycle slides, inspect animation, try reduced motion, navigate backward, replay, resize, and load the standalone artifact without internet. A successful syntax check does **not** prove visual correctness.

## What these skills deliberately avoid

- "Generate 20 slides from this topic" without examining audience and thesis.
- Mandatory Minto/ABT/Duarte rituals that flatten the speaker's actual idea.
- The notion that every slide must have 3D, motion, or a cute mascot.
- Unsupported citations, invented historical photos, pseudo-statistics, or fake live workflows.
- Infinite canvas/animation complexity that makes speaking harder.
- A new dependency-heavy framework when plain HTML is sufficient.

The central design test: **if the 3D disappeared, would the argument still hold? If the argument disappeared, would the 3D mean anything?** Both answers should be useful.
