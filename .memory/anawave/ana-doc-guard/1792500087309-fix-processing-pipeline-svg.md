---
file: docs/AnaVawe/media/processing-pipeline.svg
date: 2026-10-20
ai: litellm/glm-5.3-flash
prompt: "docs/AnaVawe/media/processing-pipeline.svg (is this up to date: analyze and fix if not)"
---

## Prompt

User asked whether Figure 3 (`processing-pipeline.svg`) is up to date with the repo, and to fix it if not.

## Solution

1. Compared the figure against the Step-5 canon introduced in commit `a725556` (exclusive selection by EA availability): `skills/create-diagrams-in-mermaid/SKILL.md`, `skills/create-diagrams-in-ea/SKILL.md` v3.1, `agents/ba-pipeline/impact-analyst.md`, `docs/ba-pipeline/workflow/workflow-diagram.md` v1.2.
2. Found residual drift: the doc-side records (Overview blockquote near Figure 3, tail comments 250/397 in both D6.2 docs) already described EXCLUSIVE semantics and claimed "the 5/5b boxes represent these two exclusive paths, never simultaneous output", but the drawing still showed a sequential flow — solid arrow 5→5b, "(Optional)" label on 5b, no EA Yes/No selectors on either box. The earlier same-day update reconciled only the comments, not the geometry.
3. Fixed the SVG (validated XML after edit):
   - Box 5 label → `5. Create Diagrams (Mermaid — EA No)`
   - Box 5b label → `5b. Create Diagrams in EA — EA Yes` (dropped the dual-mode-era "(Optional)")
   - Replaced the solid `M160 550 L160 602` sequential arrow with a white-halo dashed line WITHOUT arrowhead plus an `OR` marker between the boxes
   - Added a dated follow-up comment documenting the rendering change and noting the deliverable line shows the default EA-No output (EA-Yes run → EA Test package instead)
4. Added matching records per repo convention (historical dual-mode rows/comments kept, supersession pattern like `workflow-diagram.md` v1.1→v1.2): new Figure-3 row in `D6.2-Overview.md` Change Log + follow-up tail comment; follow-up tail comment in `references/D6.2-Software-Tools-Software-Models.md`.

## Pitfalls

- The deliverable package line ("…Mermaid Diagrams, Proposal…") cannot fit an EA-mode alternative inline (~500px box): documented in the SVG comment instead of overflowing the text.
- Output-listing decision: the line lists the DEFAULT (EA-No) mode — same convention as `kilo-code-architecture.svg` (default-state figure, EA mode explained in comments/notes).
- The `OR` link is deliberately non-arrowed: an arrowhead would reintroduce "sequential flow" semantics the fix removes.
- Label width budget inside 220px boxes ≈ 37 chars at 12px bold (precedent: `7. Impact Identification (MANDATORY)`); both new labels stay within it.
