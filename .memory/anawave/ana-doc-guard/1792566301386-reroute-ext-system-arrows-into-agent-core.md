---
operation: reroute-ext-system-arrows-into-agent-core
file: docs/AnaVawe/media/kilo-code-architecture.svg
date: 2026-10-21
ai: litellm/glm-5.3-flash
prompt: "data flow from external system should go where?"
---

## Prompt

User asked where the data flow from External Systems should go — pointing at the four dashed arrows in the Kilo Code architecture figure labelled "Arrows from external systems to Agent Core".

## Solution

Analysis (git + geometry): those arrows dead-end at y=497 — 2px inside the External Systems layer's own top edge (495) — and have done so since the original EA-era commit a725556; the comment "to Agent Core" was aspirational. Delivered D6.2 text says external systems "provide the knowledge base that feeds into the agent core", so the arrows must land on the Agent Core layer edges. Straight diagonals fail: left ones cross the QA box (30,385–290,455), central ones enter the LLM box (310–590, 385–455).

Routing implemented (fan-in bus pattern around the LLM):
- 4 feeders: M{135,315,535,745} 530 V478 (arrow-dash, head touches the bus)
- shared dashed bus y=478 spanning x=135–745 (new `.dash-flow` class = same dash style, no marker; the 455–495 band is empty)
- left riser M298 478 V300 H310 → head lands on Agent Core left edge at y=300 (Context Manager row — vocabulary/EA knowledge feed context)
- right riser M602 478 V204 H590 → head lands on Agent Core right edge at y=204 (Phase Subagents row — code repositories/templates feed the delegated subagents)
- Corridors used: x=298–307 between QA right edge (290) and LLM left edge (310); x=590–620 between Core and Integration layer. Only remaining crossings are orthogonal line crosses (orange QA arrow at y=420, LLM↔External dashed at x=450) which are acceptable.

Validated: XML parses, marker ids resolve, riser corridors geometrically clear of QA/LLM/Integration boxes. SVG header comment dated note added; content unchanged, doc captions remain valid.

## Pitfalls

- Check what arrow endpoints actually touch, not what comments claim — the "Arrows … to Agent Core" comment concealed a dead-end defect for months (EA-era inherited, preserved through regeneration).
- Before rerouting, compute the blocked rectangles (QA 30–290/385–455, LLM 310–590/385–455, Integration 620–870/50–295) and the free horizontal bands (455–495 and 350–385) — the free band is the natural place for a data-flow bus.
- Fan-in via a shared bus needs a no-marker dash class (marker-end on the bus would leave a stray head at the bus's end); feeders keep arrowheads pointing INTO the bus so flow direction reads correctly.
