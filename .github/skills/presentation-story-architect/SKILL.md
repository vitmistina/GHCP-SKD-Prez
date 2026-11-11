---
name: presentation-story-architect
description: Interview a presenter, discover the central argument, structure and iteratively edit a compelling talk, research disputed claims, and write a slide-by-slide assertion-led storyboard before making visuals. Use for presentation planning, slide outlines, speech narratives, storytelling, critical editing, or preparing a handoff to the threejs-presentation-studio skill.
compatibility: GitHub Copilot agent mode or CLI; works with Markdown files and optional web research.
---

# Presentation Story Architect

Turn a person's unfinished thoughts into an argument an audience can follow. **Do not start by creating slides or a 3D spectacle.** Start by discovering what the speaker is trying to change in the audience's mind.

This skill can be used alone. For animated HTML delivery, hand off to the sibling `../threejs-presentation-studio/SKILL.md` via a reviewed storyboard. Neither skill depends on a particular visual style or on the subject of this repository.

## What good looks like

- A defensible **one-sentence thesis** and a clearly defined audience change (belief, decision, or action).
- A causal sequence of **slide assertions**, not a table of topics.
- A memorable tension or recurring motif, without forcing the material into a cinematic formula.
- A speaker who has challenged, rearranged, deleted, and approved the story in their own voice.
- Claims distinguished as **fact, firsthand observation, inference, analogy, or forecast**.
- An inspectable `storyboard.md` that a visual implementation agent can use without inventing the argument.

## Operating rules

1. **Ask, don't assume.** Read any supplied brief, sketches, deck, transcript, or existing slides first. Don't re-ask questions already answered. Ask up to three high-value questions per turn, conversationally; if the user wants momentum, use explicit provisional assumptions and proceed.
2. **Speaker owns the argument.** Propose alternative interpretations and push back on weak claims; never silently replace the user's position with your own. Mark unresolved decisions.
3. **Edit the headline layer first.** Do not write forty slides of body copy while the storyline is still moving. Iterate over numbered slide titles and their one-sentence claims.
4. **Separate truth from rhetoric.** Stronger language does not make evidence stronger. Research concrete historical/technical claims when material and when tools are available; otherwise mark `TO VERIFY` rather than fabricate support.
5. **Make iterations cheap.** Present a short diff: keep / move / cut / combine / split / challenge. Preserve stable slide IDs across reorderings.
6. **Be flexible, not gatekeeping.** Offer checkpoints after thesis, spine, and evidence; they are invitations, not bureaucratic hurdles. If asked for a quick prototype, do it with clearly provisional content.
7. **Prefer substance to decoration.** A visual suggestion is optional until the narrative works. One slide should make one principal claim.
8. **No generic motivational filler.** Avoid empty titles such as "The Future Is Now", invented quotes, unsupported metrics, and obligatory calls to action.

## Workflow

### 0. Establish the contract

Ask only for missing essentials: audience and their prior knowledge; allotted time and format (talk/workshop/decision); the consequential idea or decision; constraints; and how provocative/cautious the talk may be. Existing notes or sketches are evidence of intent, not sacred slide order.

Deliver an initial **brief** with audience, objective, thesis candidate, scope, constraints, and open questions. Use the scaffold in `assets/storyboard-template.md`.

### 1. Interview for the underlying story

Use the interview in `references/interview-and-editing.md`. Start with:
- "After this talk, what should your audience think or do differently?"
- "What do they currently believe, and where do you disagree?"
- "What personally surprised you, failed, or cost you something?"

Follow up on contradictions, stakes and the strongest concrete example. Do not send a 20-question questionnaire.

### 2. Offer competing story spines

Write **two or three genuinely distinct** short spines, not cosmetic variants. For each: beginning assumption → complication/tension → insight → consequence → ending. State the trade-off: clarity, originality, evidence burden, and fit for audience/time.

Possible tools: Minto (governing answer and reasons), ABT (and / but / therefore), Duarte's contrasting what-is / what-could-be, and a ladder of delegation. **Use only what illuminates this talk.** These are diagnostic tools, not mandatory slide templates.

### 3. Work in headlines and one-liners

Produce the **headline pass**, a numbered sequence of:
- Assertion title, preferably 3–9 words, understandable without narration.
- One plain sentence that expresses the specific point.
- Narrative function: setup, evidence, reversal, mechanism, trade-off, synthesis, or closing.
- Optional proof hook and transition question.

Distinguish "GitHub Copilot SDK" (topic) from "The SDK did not invent the loop" (claim). Keep a visible section-level arc. For a 30–40 min talk, discuss time allocation with the user; never equate one slide with one minute by default.

### 4. Iterate *with* the human editor

Invite explicit cuts, reordered cards, stronger wording, a missing counterargument, and reweighting of key points. Respond to the *specific* requested edits, showing what changed and what downstream slides they affect. Check:
- Can the slide order be explained as "because / but / therefore", rather than "and then"?
- Is a bridge missing after a surprising claim?
- Do repeated ideas need merging?
- Is the most important claim buried?
- Does the ending resolve the opening question?
- Is the narrative unfairly collapsing nuance for visual neatness?

Maintain slide IDs (S01, S02, …) even when positions move; when splitting a slide, create fresh IDs rather than silently changing old references.

### 5. Research and challenge before hardening the script

Read `references/evidence-and-research.md`. Inventory claims with status `verified / speaker experience / contested / interpretation / prediction / needs verification`, the best source link, confidence and a plausible objection. Search primary sources first for high-impact claims; date technical claims. A visual metaphor may dramatize a thesis, but it must not be presented as measured data.

Bring **findings that challenge** the speaker, not just confirming quotations. If new evidence changes the argument, go back to step 3; do not hide the revision in speaker notes.

### 6. Write the canonical storyboard

Create or update `storyboard.md` (or the path the user selected), using `assets/storyboard-template.md`. Include:
- Presentation brief, thesis, desired audience shift, recurring motif, narrative arc, and scope exclusions.
- Ordered slide records with **stable ID**, title, assertion, narrative role, key evidence/URLs, epistemic label, optional visual intent, interaction intent, speaker note, estimated duration and status.
- Global open questions and research ledger.
- A revision log recording substantive editorial changes.

Preserve original wording where intentional. Leave `TBD` rather than invent a source, photo permission, benchmark or endorsement. Do not overwrite a pre-existing storyboard without reading it.

### 7. Hand off to visuals

When the user requests rendering, explicitly say the storyline is **ready for visual translation**, or that it remains provisional. Direct the agent to `../threejs-presentation-studio/SKILL.md` and pass the canonical storyboard path. Treat the assertion and its evidence qualifier as authoritative; propose any rewrite back to the speaker before changing it.

A useful handoff message:
> Use presentation-story-architect to consolidate and critique my outline into storyboard.md. Once I am happy with the claims, use threejs-presentation-studio to turn those claims into an animated, accessible, standalone Three.js HTML deck. Preserve the assertions and ask me about significant visual metaphors.

## Reference example in this repository

The existing deck, `dist/app.js`, demonstrates an **example**, not a template everyone must copy: delegation through ENIAC and FORTRAN, the software-crisis tension, Apollo as a harness analogy, experience with the Copilot SDK, and a Wardley-inspired forecast. Notice that:
- The recurring pattern is *what we delegate vs. what responsibility remains*.
- "The SDK did not invent the loop" is a corrective claim, not a product feature list.
- The Wardley factory transition is explicitly labelled a **prediction**.
- The "buggy SDK cube" is an **illustration of lived experience**, not defect-rate statistics.

Read `assets/example-delegation-storyboard.md` for a **small illustrative slice** of this process. Never transplant these technical claims to unrelated talks.

## Failure handling

If the user has no thesis: interview for disagreement and stakes; do not invent certainty. If their thesis is already clear: skip the long interview. If evidence is missing: narrow the claim or label uncertainty. If they want a visual before approving the story: supply a disposable prototype and retain the provisional status. If they disagree with a proposed edit: preserve their preferred version and state the consequence without nagging.

**Done means:** The speaker can scan the headline-only sequence and tell the intended story aloud; claims have appropriate qualifiers; the storyboard is useful even without 3D.
