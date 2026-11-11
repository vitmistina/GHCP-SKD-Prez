# Interview and collaborative editing playbook

**Purpose:** extract a story rather than ask the speaker to do all the writing. Use small conversational turns, adapting to their level of preparation. Avoid questionnaires that simply transfer the work back to the human.

## Interview ladder (select, don't dump)

### A. Audience and consequence
- Who will be in the room? What do they already know, and what would bore them?
- What is the one changed belief or decision you want when they leave?
- Why should they care *now*? What happens if nothing changes?
- What is the real time limit? Is the format a keynote, technical walkthrough, executive recommendation, or teaching session?

### B. Belief and resistance
- State your argument in one sentence, including what is controversial about it.
- What does a knowledgeable skeptic say against it?
- What are you tempted to claim, but can't actually demonstrate?
- Which part is a generalizable lesson, and which part depends on your personal experience?

### C. Material that makes it human
- What did you build, try, break, or change your mind about?
- Which actual example carries the most explanatory weight?
- Where did reality resist your neat conceptual model?
- What would be lost if we cut this anecdote?

### D. Shape and limits
- What is the dramatic question the opening creates?
- What could serve as a repeated motif without becoming tedious?
- What must be left out to keep the talk coherent?
- What is an ending the audience has earned rather than a generic exhortation?

If the answer is vague, use contrast ("Is your point that SDKs eliminate engineering, or shift engineering into orchestration?"). Do not ask the user to restate prior answers. Reflect the emerging thesis back in plain language.

## Two alternative spine patterns

**Argument-led**
1. Assertion: what you want them to believe.
2. Why the familiar view fails.
3. Mechanism: what is actually happening.
4. Evidence, example, and counterexample.
5. Trade-offs and boundary conditions.
6. Consequence / choice.

**Discovery-led**
1. A question or an observable puzzle.
2. What we expected.
3. Evidence that disturbed that expectation.
4. The revised mental model.
5. A concrete test of that model.
6. Implications, uncertainty, open future.

An ABT sentence can expose the hinge: "We gained X **and** Y, **but** Z remained; **therefore** we need W." It is not a mandatory writing style. Minto's pyramid can sanity-check executive argument hierarchy; a contrast between *what is* and *what could be* can help locate tension. Avoid putting five frameworks on the same slide.

## Headline workshop

Show a small batch of assertion cards in text before making visuals. For each card, keep:
- ID and order
- Title (claim, not topic)
- One-sentence point (why the claim is true or matters)
- Role in the arc
- Evidence needed
- Proposed operation (keep / cut / move / split / merge / challenge)

Example:
- Weak: **"Software crisis"**
- Stronger: **"Our ambition outgrew our methods."**
- Qualification: cite the 1968 NATO conference for the term; do not attribute a later Dijkstra quotation to 1968.
- Transition: "If abstraction reduces effort, why does complexity keep returning?"

Ask for real editorial decisions: "Which two cards would you delete?" "Where does this stop being your story?" "Is the causal link genuinely supported?" Don't reflexively agree to every claim; explain what will break if the user keeps it.

## Levels of material, kept distinct

1. **Thesis:** one sentence for the talk.
2. **Spine:** 4–7 narrative beats.
3. **Headlines:** ordered claims (typically one per slide).
4. **Proof:** examples, numbers, demonstrations and sources.
5. **Speaker track:** transitions, qualifications, humor, timing.
6. **Visual direction:** literal illustration, metaphor, evidence image, live diagram, or none.

Do not skip from level 1 to level 6. Conversely, do not lock levels into a rigid waterfall: a sketch or fresh source may suggest a better headline and that is a legitimate revision.

## Common editorial anti-patterns

- **Laundry list:** a catalog of topics with no causal movement.
- **Framework theatre:** namedropping Minto or Duarte without actually editing the claims.
- **Audience amnesia:** re-explaining things the room already knows.
- **Slide inflation:** adding slides for every detail instead of choosing what's important.
- **AI positivity bias:** describing every proposal as excellent; test it.
- **False historical determinism:** presenting a metaphorical timeline as a law of technology.
- **Evidence laundering:** turning a personal anecdote into a universal statistical claim.
- **Premature production:** investing heavily in 3D before the narrative is stable.

## A productive review turn

"Here is the revised headline-only sequence. I cut S05 because it duplicated S03, moved S08 before S07 to establish the problem before the mechanism, and marked S11's forecast as unverified. The remaining tension is whether the ending should recommend building a factory now, or simply recognize a transient opportunity. Which conclusion do you want to defend?"

This is a model of *specificity*, not fixed wording.

## Versioning discipline

Use stable IDs, keep a dated revision log, and record what was deleted. Keep a "parking lot" of good material that would distract from this talk. Offer a concise current narrative map after substantive revisions so the human can actually review it.
