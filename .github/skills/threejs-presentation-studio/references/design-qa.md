# Visual direction, accessibility and editorial QA

## Visual system rather than a bag of slides

Before coding individual scenes, define **design tokens**:
- Color roles (canvas, ink, emphasis, accent, muted, warning), not arbitrary per-slide random colors.
- Type roles (assertion, body, caption, 3D label, notes).
- Scene staging region, 16:9 safe area, alternate mobile layout.
- Geometry vocabulary (paper models, primitive diagrams, archival displays, high-detail asset or minimal vector-like solids).
- Camera vocabulary (fixed isometric, orthographic diagram, restrained perspective, occasional inspection view).
- Light, material and shadow rules.
- Motion grammar (continuous background, event-led, staged, user-controlled).
- Treatment of photographs, historical artifacts and source attribution.

There is no privileged house style. The repository's paper-like low-poly set is *one example*. For a financial briefing, sober diagrams and clear evidence may outperform cute characters. For a creative keynote, a metaphor can carry the point. Never impose the current repo's dithering or handwritten typography without the user's decision.

## Anti-slop editorial filter

Before finalizing a slide ask:
1. Could the same beautiful scene accompany ten unrelated headlines? If yes, it is decorative.
2. If we remove the voiceover, can an informed viewer still say what changed?
3. Is the model visually honest about quantities, direction, causality and uncertainty?
4. Is the headline a testable assertion, not a category label?
5. Does the audience need 3D here, or would a line of text, table or photograph be better?
6. Are we over-explaining the metaphor, or could simpler geometry make it cleaner?
7. Is every control legible, discoverable and useful during live speaking?

## Presentation accessibility

- HTML assertion copy should remain selectable and accessible; use 3D text only for extra spatial labels.
- Mark canvases clearly; provide textual equivalents for essential content.
- Support keyboard and pointer input; clickable labels should be proper buttons.
- Use strong projector-friendly contrast and large enough text, not just retina-display testing.
- Respect reduced-motion; allow pause and replay on complex animations.
- Avoid flashing, fast strobing and perpetual attention-grabbing movement.
- Verify no important text is cut off by slide footer, notches, browser bars or overlays.
- Speaker notes should be private until toggled and not obscure controls.
- Preserve a useful presentation even when 3D graphics fail.

## Delivery acceptance checklist

- [ ] Thesis and assertions match storyboard, with qualifications intact
- [ ] Global visual system is coherent and specific to the speaker
- [ ] Every 3D scene conveys a relationship rather than just decorating a title
- [ ] Scene start/end states and replay behavior are defined
- [ ] Reduced-motion states are complete and readable
- [ ] Prev/next, keyboard, overview, notes, fullscreen and deep links work where supported
- [ ] Any internal step controls do not trap the presenter
- [ ] No unexpected GPU/resource growth on repeated navigation
- [ ] 16:9 projection, narrow screen and 200% zoom reviewed
- [ ] Text contrast, focus states and error fallback reviewed
- [ ] Attribution/rights for photographs, fonts and models recorded
- [ ] Standalone HTML built from source and tested offline
- [ ] Browser test evidence or honest untested limitations reported
- [ ] No independent second workflow competing to generate the same artifact

## Review language

Useful: "The second signal is too similar to the first, so the feedback loop isn't obvious. I changed its path and timing."

Not useful: "Enhanced the scene with engaging dynamic visuals."

Describe what **cognitive work** the visual performs.
