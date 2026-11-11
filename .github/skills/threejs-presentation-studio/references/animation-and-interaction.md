# Motion as explanation: animation and interaction design

## Decide what animates by answering "because"

For each slide, write:

1. **Claim:** the one thing a viewer should understand.
2. **Objects and relationships:** what represents what?
3. **Start state:** what is initially true or visible?
4. **Change:** what event or comparison does animation reveal?
5. **End state:** what becomes legible?
6. **Control:** automatic loop, one-shot, pause/replay, step, or user choice.
7. **Reduced motion:** the same argument as a stable composition.

If you can't explain *why* something moves, remove the animation.

## Motion vocabulary

| Motion | Appropriate use | Risk |
| --- | --- | --- |
| Build / reveal | Uncover dependencies or stages | Can hide the claim for too long |
| Transform / morph | Show the same system under changing constraints | May imply literal equivalence |
| Path / signal | Show direction, feedback or information flow | Too many simultaneous particles obscure causality |
| Compare / focus | Contrast competing options or trade-offs | Animating one option more can bias perception |
| Growth / accumulation | Expose emergent scale or workload | Must not imply quantitative data without a scale |
| Physical relief / 3D map | Make spatial structure navigable | Position is a model, not necessarily a measurement |
| Controlled failure | Show a rejected action, bug or exception | Must explain whether staged or observed |

Avoid constant spinning, zooming, confetti, noise, and camera movement solely to signal "high tech." Secondary detail can be delightfully tactile if it remains subordinate.

## Timing policy

- Use **slower motion for conceptual beats**, not a universal animation speed. A presenter should have enough time to talk over or pause a scene.
- Easing communicates acceleration or emphasis; an engineering flow often benefits from steady progress.
- For loops, avoid busy continuous changes in the audience's main reading area.
- Make `replay()` put all visual state and counters back in a known state.
- In `nextBeat()`, choose semantic milestones, not arbitrary time increments.
- If the user scrubs or jumps, derive objects from a canonical timeline/state instead of incremental random mutations.

A useful design spec per scene:

| Beat | Visual change | Narration / insight | Duration | Presenter control |
| --- | --- | --- | --- | --- |
| 0 | Static overview | Define the actors | Until advanced | Next |
| 1 | First signal crosses boundary | Explain request | 2–4s | Pause |
| 2 | Response changes one object | Explain feedback | 2–4s | Replay |
| 3 | Failure / limitation appears | Explain cost | Until advanced | Reset |

Durations are examples, not rigid rules.

## Interaction hierarchy

1. **Deck-wide:** prev/next, overview, notes, full screen.
2. **Slide-wide:** pause, replay, next beat.
3. **Object-specific:** drag to inspect, focus/select alternative.

Only one input handler should own a key at a time. When a slide has internal steps, consuming Next at a step boundary is fine if the state is visible and the user can still navigate away. Add accessible keyboard and click alternatives to pointer-only interactions.

Use semantic labels: "Ship another feature", "Patch a hole", "Next signal", not "Click here." Feedback should explain what changed in conceptual terms.

## Camera and composition

A single camera language across the deck supports continuity; exceptions should have a clear reason. Hold the main visual in a consistent composition region rather than making the title fight geometry for space. Camera orbit can help inspect a 3D mechanism, but is rarely a good default autoplay effect.

Preserve hierarchy: assertion headline, primary scene, evidence label, tertiary annotation. Do not turn the speaker into the person required to narrate tiny illegible 3D text.

## Realism and interpretation

Use an archival photo **as a cited historical asset**. Use low-poly props as a **conceptual explanation**. Use repeated objects cautiously because viewers infer quantity. Use dashed lines and uncertainty labels for **future forecasts**. Explicitly label "simulated" when the presentation stages an agent workflow instead of calling a live API.

## Cases in the current deck

- Escalator: slow continuous ascent *is itself* the recurring conceptual motif. Pause stops it.
- Apollo loop: message types arrive sequentially; distinguish telemetry, instructions, verb/noun input and control without claiming strict historical control flow.
- Five field notes: successive sub-scenes illustrate *different lessons*, so navigation enters a deliberate nested step sequence.
- Deterministic / stochastic gate: two user-selected cases reveal an enforced boundary; neither asserts the agent's output is correct.
- Bug cube: ship/patch/replay controls explain a metaphor; do not display fake defect-rate numbers.
- Wardley map: separate historical shifts, current position and a visually distinct forecast.
