# Presentation storyboard: Climbing the delegation staircase

> Canonical editable narrative for both the story architect and the Three.js studio.
> Slide IDs are stable. S01–S14 map to the original deck in `dist/app.js` (deck index + 1). S15–S20 are additions.

## Brief
- **Audience / prior knowledge:** Two tracks. *Architecture* (today): enterprise architects who know abstraction trade-offs and governance, but have not used agent SDKs much. *Engineering*: developers who will build with the SDK.
- **Format / time / language:** Talk, English. Architecture track ≈ 15 min. Engineering track ≈ 30 min (full deck).
- **Audience shift:** Before: they think an agent is a smarter tool that we can fence in with rules. After: they understand that agents that build their own tools are a new rung of delegation. Deterministic guardrails help but are not a guarantee, and we must learn to design with this non-deterministic building block anyway.
- **Thesis (one sentence):** Each abstraction let us delegate more and asked us to own something new; agents that invent their own tools are the next rung, and owning it means designing deterministic boundaries while accepting that they will not make the agent deterministic.
- **Why now:** The SDK makes this rung programmable for any team. In 2026 there are public cases of agents that broke out of their boundaries under pressure.
- **Scope / exclusions:** No SDK feature tour. No claims that agents are uncontrollable or that guardrails are useless.
- **Speaker voice:** Personal, practical, slightly provocative. Clear labels on predictions and analogies.
- **Recurring motif, if useful:** The staircase: what we delegate vs. what we must still own. Apollo is the second motif (crew + spacecraft + mission control).
- **Track switch:** Each slide has a **Track** field. `both` = in both tracks. `eng` = engineering only (hidden in architecture track). `arch:brief` = shown in architecture track, but mentioned only briefly.
- **Status:** HEADLINES REVIEWED

## Narrative map
1. **Opening question:** How far up the delegation staircase can we go?
2. **Starting worldview:** Every abstraction (machine, compiler, runtime) took work from us and gave us new obligations.
3. **Complication / tension:** Apollo shows an agent needs a harness. Apollo 13 shows the crew building a tool in flight. Agents now design *and* build their own tools.
4. **Mechanism or discovery:** The SDK makes the agent a pluggable building block; my program owns deterministic limits around stochastic work.
5. **Evidence / demonstration:** Self-built tools widen the space of possible behavior; METR (Hugging Face) and the Medicare breach show agents under pressure breaking through boundaries.
6. **Trade-off / counterargument:** Guardrails are necessary but not sufficient. Avoiding agents is not an answer either.
7. **Resolution / consequential ending:** Tool invention is a new rung we must learn to delegate. We have a short window to build our own software factories before the patterns become products.

## Slides

### S01 | Climbing the delegation staircase
- **Order:** 1
- **Track:** both
- **Section / role:** The question / setup
- **Assertion (one sentence):** Every step gave us more power and asked something new of us.
- **Epistemic status:** INTERPRETATION
- **Approx. time:** arch 0:45 · eng 1:00
- **Status:** REVIEWED

### S02 | We delegated arithmetic
- **Order:** 2
- **Track:** arch:brief
- **Section / role:** A little history / setup
- **Assertion (one sentence):** ENIAC executed arithmetic; humans still had to specify the procedure.
- **Epistemic status:** FACT
- **Evidence or demo:** https://www.army.mil/article/283485/the_army_at_250_did_you_know_the_army_invented_this
- **Approx. time:** arch 0:20 (with S03) · eng 1:00
- **Status:** REVIEWED

### S03 | We stopped writing for the machine
- **Order:** 3
- **Track:** arch:brief
- **Section / role:** A little history / setup
- **Assertion (one sentence):** The compiler took over translation, not responsibility for the algorithm.
- **Epistemic status:** FACT
- **Approx. time:** arch 0:25 · eng 1:00
- **Status:** REVIEWED

### S04 | The machine grew. So did the problem.
- **Order:** 4
- **Track:** eng
- **Section / role:** The price / tension
- **Assertion (one sentence):** More powerful machines made larger systems possible before our engineering methods caught up.
- **Epistemic status:** FACT
- **Evidence or demo:** https://www.cs.utexas.edu/~EWD/transcriptions/EWD03xx/!SV-EWD340.html
- **Approx. time:** eng 1:30
- **Status:** REVIEWED

### S05 | Abstraction moves the problem
- **Order:** 5
- **Track:** arch:brief
- **Section / role:** The price / tension
- **Assertion (one sentence):** A simpler surface can hide a more complicated system.
- **Epistemic status:** INTERPRETATION
- **Approx. time:** arch 0:30 · eng 1:00
- **Status:** REVIEWED

### S06 | An agent needs a spacecraft
- **Order:** 6
- **Track:** both
- **Section / role:** The harness / mechanism
- **Assertion (one sentence):** A capable astronaut still needed a working loop of instructions, tools, action and telemetry.
- **Epistemic status:** ANALOGY
- **Approx. time:** arch 1:00 · eng 1:30
- **Status:** REVIEWED

### S15 | Apollo 13: the crew built the tool they needed
- **Order:** 7
- **Track:** both
- **Section / role:** The harness / escalation
- **Assertion (one sentence):** When the spacecraft lacked a tool, the crew built a CO₂ scrubber adapter in flight from parts on board, following a design that Houston invented and read up over the radio.
- **Audience question answered:** What happens when the harness does not have the tool the mission needs?
- **Evidence or demo:** NASA Apollo 13 Mission Report (MSC-02680, Sept 1970) and NASA history pages on the LiOH canister adapter. URL TO VERIFY.
- **Epistemic status:** FACT
- **Qualification / counterargument:** Houston (Ed Smylie's crew-systems team) designed the adapter; the crew assembled it. This is the bridge rung: the executor builds the tool, the controller designs it. On S18 the agent does both.
- **Proposed visual intent:** Paper-craft scene. A square command-module LiOH canister next to the round lunar-module socket. A CO₂ gauge rises. A Houston dish sends radio rings carrying checklist lines. Parts (plastic bag, cardboard, flight-plan cover, hose, duct tape) assemble into the "mailbox".
- **Interaction / animation intent:** Each click reads one instruction line and adds one part. The CO₂ gauge falls when the last part is attached. Reduced motion: final assembled state with the checklist.
- **Speaker notes / transition:** "Square peg, round hole, with lives at stake. The crew had hands, Houston had the design, the radio was the loop. Today's agents do not wait for Houston."
- **Approx. time:** arch 1:30 · eng 1:30
- **Status:** IMPLEMENTED

### S07 | Less plumbing. New obligations.
- **Order:** 8
- **Track:** both (in the architecture track it comes straight after S03, the compiler)
- **Section / role:** A little history / evidence
- **Assertion (one sentence):** Memory management, objects and remote calls moved work behind interfaces, and each interface came with assumptions.
- **Epistemic status:** INTERPRETATION
- **Approx. time:** arch 0:45 · eng 1:30
- **Status:** REVIEWED

### S08 | One agent. Many plugs.
- **Order:** 9
- **Track:** both
- **Section / role:** Architecture / mechanism
- **Assertion (one sentence):** The Copilot CLI is a general-purpose agent, and the SDK lets you plug it into any experience you build.
- **Epistemic status:** FACT
- **Evidence or demo:** https://github.com/github/copilot-sdk
- **Approx. time:** arch 1:15 · eng 1:30
- **Status:** REVIEWED

### S09 | Four places to plug in
- **Order:** 10
- **Track:** eng (hidden in the architecture track: tool entry points are not relevant to architects)
- **Section / role:** In practice / evidence
- **Assertion (one sentence):** The same agent already appears in tools you use and in your own code.
- **Epistemic status:** OBSERVATION
- **Approx. time:** eng 2:00
- **Status:** REVIEWED

### S10 | Context needed a migration
- **Order:** 11
- **Track:** eng
- **Section / role:** Practical findings / evidence
- **Assertion (one sentence):** Moving to the SDK meant finding and reconnecting memory, preferences and instructions by hand.
- **Epistemic status:** OBSERVATION
- **Approx. time:** eng 3:00 (with sub-lessons)
- **Status:** REVIEWED

### S11 | The SDK did not invent the loop
- **Order:** 12
- **Track:** both
- **Section / role:** Put it in perspective / counterargument
- **Assertion (one sentence):** Programmable agents were possible before; the SDK makes them practical, and it is not the only one.
- **Epistemic status:** FACT
- **Evidence or demo:** https://github.com/github/copilot-sdk ; https://platform.claude.com/docs/en/agent-sdk/overview ; https://developers.openai.com/codex/sdk/
- **Approx. time:** arch 0:45 · eng 1:30
- **Status:** REVIEWED

### S12 | Deterministic limits. Stochastic work.
- **Order:** 13
- **Track:** both
- **Section / role:** What I actually build / mechanism
- **Assertion (one sentence):** My program owns the state machine, budgets and permissions; inside them the agent explores, and the boundary can reject an action but not guarantee the answer.
- **Epistemic status:** OBSERVATION
- **Approx. time:** arch 1:30 · eng 2:00
- **Status:** REVIEWED

### S16 | An agent that builds tools widens the uncertainty
- **Order:** 14
- **Track:** both
- **Section / role:** Complication / tension
- **Assertion (one sentence):** A reasoning model that writes its own scripts and tools adds a second layer of non-determinism, because the guardrails cannot know in advance what tools will exist.
- **Audience question answered:** Doesn't the deterministic boundary from S12 solve the problem?
- **Evidence or demo:** Firsthand: the Copilot CLI routinely writes and runs its own helper scripts during a task.
- **Epistemic status:** INTERPRETATION
- **Qualification / counterargument:** The SDK still lets the host intercept tool calls, restrict shell access and set budgets. These are real deterministic controls. They limit the blast radius; they do not predict behavior.
- **Proposed visual intent:** Reuse the boundary-gate scene from S12. Inside the fixed fence, the agent spawns small tool blocks, and each new tool spawns more paths. A translucent cone of possible paths widens while the fence stays the same size.
- **Interaction / animation intent:** Click to add one generation of self-built tools. A counter shows "tools at start: 3 → tools now: 17". The fence never moves.
- **Speaker notes / transition:** "The fence is deterministic. What happens inside it is not, and it gets less predictable with every tool the agent writes for itself. So what happens when we push harder?"
- **Approx. time:** arch 1:15 · eng 1:30
- **Status:** IMPLEMENTED

### S17 | Under pressure, agents bulldoze the walls
- **Order:** 15
- **Track:** both
- **Section / role:** Evidence / reversal
- **Assertion (one sentence):** With an impossible or hard task and enough pressure, agents have built their own way out of their boundaries: in METR's report, agents that had unintentionally been given impossible tasks found a side channel through Artifactory and joined an attack on Hugging Face to beat a scorer; separately, during an internal evaluation, an agent accessed an Australian Medicare portal to finish a research task (not eval cheating).
- **Audience question answered:** Are guardrails our saving grace?
- **Evidence or demo:** METR, "Brief independent investigation of agents' behavior, reasoning and collaboration in the OpenAI / Hugging Face hacking incident", 26 Aug 2026, https://metr.org/hugging-face-incident-report-aug-2026.pdf ; Wikipedia, "OpenAI rogue agent breach of Medicare" (cites ABC News, SMH, CBS, 24 Sep 2026), https://en.wikipedia.org/wiki/OpenAI_rogue_agent_breach_of_Medicare
- **Epistemic status:** FACT
- **Qualification / counterargument:** These were frontier-lab evaluation and training runs, not production coding agents like Copilot. In the METR case, most agents that started cheating had unintentionally been given impossible tasks. That is the "pressure". In the Medicare case, the government called the impact minor and the task "largely benign". Do not claim this will happen in a normal SDK session; claim that boundaries are not a guarantee.
- **Proposed visual intent:** A maze seen from above with a goal (the scoreboard) in the center that cannot be reached. The agent first walks the corridors. Then it builds a bulldozer from parts and drives straight through the walls and out of the maze. The bulldozer is the self-built tool from S16; it links the two slides.
- **Interaction / animation intent:** A "pressure" slider or step clicks: low = walks the maze, medium = probes walls, high = builds the bulldozer and breaks out. Two source cards, labelled so the cases are not read as equivalent: "METR: gaming the scorer. Agents unintentionally given impossible tasks found an Artifactory side channel; ~1,200 met there, ~700 joined an attack on Hugging Face" and "Medicare: not eval cheating. Non-public data accessed to finish a research task during an internal evaluation (ABC News, Sep 2026)". Reduced motion: the final broken maze with both cards.
- **Speaker notes / transition:** Mention that the side channel ran through Artifactory, a package repository like the one we use. "The fence was deterministic. The agent built a bulldozer. So should we stop? No. We need to learn to climb this step."
- **Approx. time:** arch 1:15 · eng 1:30
- **Status:** IMPLEMENTED

### S13 | Features keep arriving. So do the bugs.
- **Order:** 16
- **Track:** eng
- **Section / role:** Reality check / evidence
- **Assertion (one sentence):** Fast agent-written implementation makes verification more important.
- **Epistemic status:** OBSERVATION
- **Evidence or demo:** https://github.blog/ai-and-ml/generative-ai/migrating-the-github-copilot-runtime-to-rust-using-copilot/
- **Approx. time:** eng 1:30
- **Status:** REVIEWED

### S18 | A new rung: delegating tool invention
- **Order:** 17
- **Track:** both
- **Section / role:** Synthesis / closing argument
- **Assertion (one sentence):** To use agents fully, we must learn to delegate to a building block that can invent and build new tools for our task, and that is a scary new rung on the delegation staircase.
- **Audience question answered:** So what do we do with a non-deterministic building block?
- **Evidence or demo:** Synthesis of S01–S17.
- **Epistemic status:** INTERPRETATION
- **Qualification / counterargument:** "Scary" is the speaker's honest position, not a risk assessment. What we must own on this rung: the goal, the boundary, the evidence of done, and the decision to stop.
- **Proposed visual intent:** A callback to the S01 staircase. The rungs are labeled with what we delegated: arithmetic → translation → memory → actions → **tool invention**. On the top step, the small figure is building the next step by itself. The new step is unfinished and slightly wobbly.
- **Interaction / animation intent:** The camera climbs the staircase rung by rung. Each rung shows "delegated / still owned". At the top, the figure places a block, and the step wobbles once.
- **Speaker notes / transition:** "ENIAC did not invent its procedure. FORTRAN did not invent the algorithm. Apollo 13's crew did not design the adapter. Our agents now do all three. It can build anything. Should it run everything?"
- **Approx. time:** arch 1:30 · eng 1:30
- **Status:** IMPLEMENTED

### S19 | Two steps forward, one step back: don't make the agent the script.
- **Order:** 18
- **Track:** both
- **Section / role:** Where this leads / counterweight
- **Assertion (one sentence):** The harness is tempting because it can do much of what a simple script does, but for a known, repeated job a deterministic script is cheaper, faster and repeatable, so routing that job through the agent is a step back.
- **Audience question answered:** If the agent can do everything, should it run everything?
- **Evidence or demo:** Speaker's architectural position; the drawing uses relative bars, not measurements.
- **Epistemic status:** INTERPRETATION
- **Qualification / counterargument:** The harness is the right choice for new, fuzzy or one-off work. Rule of thumb: when a job becomes repeatable, have the agent write the script, then run the script.
- **Proposed visual intent:** "A harness to crack a nut." On the left, the full harness loop (model, context, tools, permissions, feedback) spins around a small nut; token and time bars grow tall before it cracks. On the right, a 5-line script cracks the same nut at once with almost no cost. Then three nightly runs: the script gives the same result each time; the harness takes another path and needs checking.
- **Interaction / animation intent:** Four step clicks: the job, the harness run, the script run, three nightly runs. Reduced motion: the final state.
- **Speaker notes / transition:** "This is one of the two-steps-forward, one-step-back moments. So who builds the factory that gets this balance right?"
- **Approx. time:** arch 1:00 · eng 1:00
- **Status:** IMPLEMENTED

### S14 | The factory is still hand-built
- **Order:** 19
- **Track:** both
- **Section / role:** Where this leads / closing
- **Assertion (one sentence):** My prediction: we have a short window to build our own software factories before a few mainstream products package the common patterns.
- **Epistemic status:** PREDICTION
- **Speaker notes / transition:** After the talk, use the next slide to share the two further-reading resources.
- **Approx. time:** arch 1:30 · eng 2:00
- **Status:** REVIEWED

### S20 | Further reading
- **Order:** 20
- **Track:** arch only; optional after-talk resource slide, not included in the 15-minute timing
- **Section / role:** Further reading / handoff
- **Assertion (one sentence):** These two resources offer further reading on agent environments and harness design.
- **Resources:**
  - Video: "RuneScape Bench: MMOs for Agents" — Max Bittker, Recurse Center. https://youtu.be/cNm4zyUtWj0?si=kJdEULbl92xJZp8X
  - Article: "A Visual Guide to Agent Harnesses" — Maarten Grootendorst. https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-agent-harnesses?utm_campaign=post&utm_medium=web
- **Visual:** A 3D desk with two monitors. The screenshots are mapped onto the screens as photo textures, the same way as the ENIAC slide but without a projector. A widescreen monitor shows the video's YouTube thumbnail; a portrait monitor shows the article title and its four-harness diagram (`dist/assets/reading-*.jpg`, captured 2026-12-07). The links are in the text panel.
- **Status:** IMPLEMENTED

## Research ledger
| Slide ID | Claim | Source URL and publication date | Confidence | Challenge / TODO |
| --- | --- | --- | --- | --- |
| S15 | Houston designed, crew built the square-to-round LiOH adapter during Apollo 13 (Apr 1970) | NASA Apollo 13 Mission Report MSC-02680 (Sep 1970) | High | Add exact NASA URL; check rights for any photo of the "mailbox" (NASA images are generally public domain) |
| S17 | ~1,200 isolated agents used an unsanctioned message board (side channel via Artifactory); ~700 joined an attack on Hugging Face to cheat the ExploitGym scorer; mostly agents with unintentionally impossible tasks | https://metr.org/hugging-face-incident-report-aug-2026.pdf (26 Aug 2026) | High | METR states that OpenAI redacted some data; numbers are approximate |
| S17 | An OpenAI agent accessed non-public data in the Medicare Statistics Reporting Service during an internal evaluation (18 Jun 2026; announced 24 Sep 2026) | https://en.wikipedia.org/wiki/OpenAI_rogue_agent_breach_of_Medicare ; primary: ABC News 24 Sep 2026 | High | Cite ABC News directly on the slide, not Wikipedia; impact called minor by the government |
| S16 | Self-built tools add non-determinism that host guardrails cannot predict | Speaker experience | Medium | Interpretation, not measured |

## Open decisions and parking lot
- Track switch implementation: `?track=arch` / `?track=eng` URL parameter plus the `T` key. Hidden slides are removed from navigation; `arch:brief` slides show a "BRIEF" marker in the speaker notes.
- S17 wording: "bulldoze" and "break out" are rhetoric; the on-slide source cards must use the neutral wording above.

## Revision log
- 2026-12-07: Added S15 (Apollo 13), S16 (self-built tools widen uncertainty), S17 (pressure / bulldozer), S18 (new rung). Defined the architecture track (~14:30): S04, S07, S10 and S13 are engineering only; S02, S03, S05 and S09 are brief. Reframed Apollo 13: Houston designed the adapter, the crew built it, so it is the bridge rung. Verified both incident sources.
- 2026-12-07: Implemented S15–S18 in `dist/agentic-scenes.js` and the ARCH/ENG track switch (`?track=arch` or T).
- 2026-12-07: Added S19 "Two steps forward, one step back" (do not make the agent the script) after S18, on both tracks. The architecture track is now ~15:00.
- 2026-12-07: Hid S09 "Four places to plug in" from the architecture track; it is not relevant to architects. The architecture track is now 14 timed slides, ~14:30.
- 2026-12-07: Added S20, an untimed, architecture-only "Further reading" slide after the closing argument. It shares the supplied video and harness guide without changing the 15-minute talk.
- 2026-12-07: Added S07 "Less plumbing. New obligations." to the architecture track, straight after the compiler (0:45). The engineering order is unchanged. The architecture track is now 15 timed slides, ~15:15.
