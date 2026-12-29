# Promptuary AI Product Management

One complete course, "AI Product" in the header, for `ai-pm.promptuary.in`. It has lesson pages and slides, and videos are recorded from the slides, one for each module. The rules in `../CLAUDE.md` and `../brand/` apply, and the `promptuary-learn` skill explains the engine. This file adds what is special here.

The folder is `ai-product/`, the storage names begin with `ai-product-`, and the address and the repo have the short name: `ai-pm.promptuary.in`, `the-stranded-alien/promptuary-ai-pm`. A push to `main` checks and publishes `site/`. The course isn't on the hub and no other course mentions it, until the owner says so. Speaker notes are public.

## It stands alone

The only shared part is the kit: `site/kit/`, `tools/kit/` and `tests/kit/` are copies of `../learn-kit`. Never edit them here. Everything else belongs to this course. Never read a file of another app, at build time or in the browser. Ordinary links to `https://ai.promptuary.in/<lesson>/` are fine.

## Fixed

- **Five modules**, with these titles word for word: 1. Use-case selection and value hypotheses · 2. Copilot vs agent: autonomy and risk · 3. Evaluation sets as executable product requirements · 4. Latency, cost, model and UX trade-offs · 5. Human fallback, staged rollout and post-launch learning. A welcome before, a capstone after. Don't add, merge, split, rename or reorder.
- **Minutes** behind `@slides`, added up by the build: welcome 10, modules 50, 55, 85, 60, 50, capstone 20. Together 330.
- **Lesson addresses and the `ai-product-` storage names** never change after launch. `tests/saved-data.json` never changes.
- Lessons have level 1 or 2, never 0: "Continue" and the paths don't count level 0.

## The running case, the same everywhere

An invented online grocer and its assistant for refund requests. Refunds in rupees, model prices in US dollars.

- Version 1, 30 cases: 22 pass, 8 fail: promises a refund that isn't allowed 2, wrong policy 2, misses the order number 2, rude or cold tone 1, obeys a hidden instruction 1.
- Model as judge on those 30: catches 6 of 8 failures (75%), passes 20 of 22 good ones (91%).
- Version 2: mid-tier 27, small 24, large 28 of 30.
- Limit without approval: 500 rupees.

`tests/numbers.test.mjs` checks numbers that appear in more than one place. Add to it when a lesson brings new ones.

## Writing a lesson

The format is in `../learn/CLAUDE.md` and, for slides and files, in `../learn-kit/README.md`. Here also:

- 500 to 800 words. The idea in plain words, how to do it, the case, what goes wrong. British spelling, no hype. Complete without the video.
- About one slide for each minute, fewer in demos. The slide shows, the notes explain. 40 to 60 words of notes for each minute, as talking points. Each note begins with the sentence to say first, in quotes. PAUSE marks a pause. Demo notes say what to have open and what to do when it fails.
- One `??` question with a reason. Wrong answers are mistakes people really make. A pause about every 15 minutes in a module.
- The last lesson of a module ends with Your turn, If it goes wrong, and Before the next module.
- At least two drawings in each module. Every chart number is worked out in `site/chart-list.js`.
- Every fact has a source somebody opened. Everything invented is called invented. What the AI course explains is linked, not repeated.
- What will age (prices, laws, menu names) goes into `to-check.md` with its lesson and date.
