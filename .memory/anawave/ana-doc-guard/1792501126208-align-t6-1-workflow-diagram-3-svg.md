---
operation: align-t6-1-workflow-diagram-3-svg
file: docs/AnaVawe/media/T6-1-workflow-diagram-3.svg
date: 2026-10-20
ai: litellm/glm-5.3-flash
prompt: "analyze repo, analyze docs/AnaVawe/media/T6-1-workflow-diagram-3.svg it is up to date with repo; if not fix it"
---

## Prompt

User asked whether `docs/AnaVawe/media/T6-1-workflow-diagram-3.svg` (Figure 2 of the D6.1 study) is up to date with the repo, and to fix it if not.

## Solution

1. Classification: the asset was already regenerated 2026-10-13 from the delivered v1.0 snapshot to the v2.0 mapping and is referenced **only** by `docs/AnaVawe/references/D6.1-Formalized-Approach-Automated-Processing-v4-study.md` (Figure 2, with a 2026-10-13 update-note blockquote); it is the figure-level sibling of Figure 1 (`T6-1-workflow-diagram-v2.svg`). Per docs/README.md, updates are noted in the *referencing* document — for this figure that is the study doc, not D6.1-Overview.md (Overview embeds Figure 1 only, so no Overview change-log row).
2. Compared against the current canon: `docs/ba-pipeline/workflow/BA-workflow-complete-process-v2-en.md` summary table + commit `a725556` (same-day Step-5 exclusive canon). Found: mandatory set 1,2,3,4,7 still correct; but (a) the subtitle still said "Current canonical Mermaid-only workflow" — stale since EA was restored as an optional config-gated tool (b438105/ec0368d) and Step 5 became EXCLUSIVE by EA availability; (b) the Step-5 box lacked the default-mode labeling that `processing-pipeline.svg` got the same day.
3. Fixed the SVG (validated XML after edit): subtitle → "Current canonical workflow (Mermaid default; EA optional by config)"; Step-5 label → "5. Create Diagrams (Mermaid — EA No)" (verbatim label style of processing-pipeline.svg box 5); mapping summary box enlarged (60→95px, moved up to y=255) and extended with two note lines: exclusive rule ("Mermaid (EA No, default) OR EA (EA Yes) — exclusive, never both") and EA-Yes path ("create-diagrams-in-ea only, output in the EA Test package (no .md copies)"); added a dated HTML comment explaining the exclusive canon and the default-state-figure convention.
4. Doc-side records: appended a **Update (2026-10-20)** line to the existing 2026-10-13 Figure-updated blockquote in the study doc, plus a new dated tail comment (supersession pattern; delivered research text untouched).

## Pitfalls

- **Do NOT add a visible 5b box to this figure.** `processing-pipeline.svg` got a physical 5b box/ OR divider, but this figure's role is "consistent with Figure 1" and Figure 1 has no 5b — a default-state drawing (default visible, EA-Yes path in notes/comment, kilo-code-architecture convention) keeps the two T6-1 figures coherent. Making Figure 2 more detailed than Figure 1 would be worse than text-level notes.
- **Label width budget in these 170px/11px boxes ≈ 34–37 chars** (existing tolerated max: "7A. Playwright Analysis (Optional)" = 34; v2.svg tolerates 36 = "7. Impact Identification (MANDATORY)"). "5. Create Diagrams (Mermaid — EA No)" = 37 chars, marginally within the family precedent; shorter alternatives ("5. Diagrams (Mermaid — EA No)") lose the verb.
- The 37-char budget was derived for **220px boxes at 12px bold** in processing-pipeline — rescale per figure geometry, do not reuse the number blindly.
- Two different "Figure 3"s exist: D6.2's Figure 3 is `processing-pipeline.svg`; the D6.1 study's Figure 2 is `T6-1-workflow-diagram-3.svg` (the "3" is the T6.1 asset version, part of the delivered filename — do not rename).
- Related known drift (flagged, not fixed in this scope): Figure 1 (`T6-1-workflow-diagram-v2.svg`) still shows "5. Create Diagrams (Mermaid)" without the exclusive/EA-availability note and is also referenced by `D6.1-Overview.md` — a follow-up would need blockquote + Overview change-log row there.
- Step 0 (Config Injection) is not drawn in either T6-1 figure; both were regenerated after Step 0 existed in canon (documented 06.10.2026) without it — treat as intentional phase-boundary simplification, not staleness.
