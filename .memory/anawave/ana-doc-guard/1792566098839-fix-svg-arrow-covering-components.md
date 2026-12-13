---
operation: fix-svg-arrow-covering-components
file: docs/AnaVawe/media/kilo-code-architecture.svg
date: 2026-10-21
ai: litellm/glm-5.3-flash
prompt: "fix spaces between components in agent core so arrows dont cover them"
---

## Prompt

User asked to fix the spacing between components in the Agent Core layer of `docs/AnaVawe/media/kilo-code-architecture.svg` so that arrows do not cover the component boxes.

## Solution

Root cause had two parts:
1. Arrow `<marker>`s used the SVG default `markerUnits="strokeWidth"` — with `.arrow { stroke-width: 2 }` every head renders at 2x its nominal size (~20px long for the dark arrow), so heads drawn on short 8–10px connector paths spilled onto both boxes.
2. Agent Core inter-component gaps were far too small: 8px (85–147 → 155), 10px (→225), 8px (→285).

Fix, keeping the layer box (310,50,280,300) and all other layers untouched:
- All four markers got `markerUnits="userSpaceOnUse"` and `refX` = markerWidth (10 or 8) so heads render at nominal size with the tip exactly at the path end (edge-aligned, no poke-in).
- Components re-spaced to uniform 13px gaps by trimming box heights 2px each: Workflow Orchestrator y=85 h=60 (ends 145), Phase Subagents y=158 h=56 (ends 214), Skills Manager y=227 h=50 (ends 277), Context Manager y=290 h=50 (ends 340), 10px bottom margin; text baselines re-anchored to each box top (+16/+28/+40…).
- Internal arrows rewritten to span the full gap: M450 145→158, 214→227, 277→290.
- QA green arrow end moved L307 320 → L310 320 so the tip touches the Agent Core left edge exactly with the new refX.
- Dated cosmetic-fix note appended to the SVG header comment; content unchanged, so the figure captions in the two D6.2 docs stayed as-is.

Validated: ET.parse OK, all `url(#…)` marker ids resolve, geometry arithmetic checked.

## Pitfalls

- SVG arrows "covering" neighboring shapes are usually the default `markerUnits="strokeWidth"` scaling heads by the stroke width — check markers before blaming geometry.
- With `refX` equal to markerWidth the tip lands exactly on the path endpoint (edge-aligned); with `refX` one unit less the tip pokes ~1px past the edge into the box stroke.
- Re-spacing must respect the fixed layer height: distribute saved box-height pixels across gaps AND keep a ~10px bottom margin, otherwise the last box touches the layer edge.
