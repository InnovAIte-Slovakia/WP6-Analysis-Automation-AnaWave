---
operation: reconcile-user-guide-architecture-svg
file: docs/AnaVawe/media/user-guide-architecture.svg
date: 2026-10-20
ai: litellm/glm-5.3-flash
prompt: "is docs/AnaVawe/media/user-guide-architecture.svg up to date? if no, fix it"
---

## Prompt

User asked whether `docs/AnaVawe/media/user-guide-architecture.svg` (Figure 7 of D6.2) is up to date with the repo, and to fix it if not.

## Solution

1. Classification: Figure 7 of D6.2, embedded in BOTH `D6.2-Overview.md` and `references/D6.2-Software-Tools-Software-Models.md` (§6.1 User Guide); last regenerated 13.10 with the "EA replaced by Integration Layer" Mermaid-only message. The whole D6.2 figure family (Figs 2, 3, 4, 5, 6) was reconciled on 20.10 with the optional-EA canon (`b438105`/`ec0368d` + `a725556`) — **Figure 7 was the only one left behind**.
2. Verdict: rendered content is default-state-consistent (no false claims), but stale by omission — the Integration Layer sublabel ("File Tools · DB CLIs · Browser MCP") showed no EA-optional marking, so an EA-configured user would get an incomplete "this is how it works" end-to-end picture; the figure's 13.10 comment/13.10 notes describe "EA replaced" — pre-restoration wording.
3. Fixed the SVG (validated XML): Integration Layer gains a second sublabel `EA MCP — optional, config-gated` (31 chars ≈ 155px, safe in the 200px box); first sublabel nudged y278→276, new line at y289 (box bottom 295, ~3px descender clearance — no box/arrow geometry change); dated 20.10 comment explains parity with Figure 4, that "EA replaced" is pre-restoration history, and the default-state convention (EA-Yes run: diagrams in the EA Test package via `create-diagrams-in-ea`, no `.md` copies).
4. Doc-side records, dual-embed pattern: (a) `references/…` — `Update (2026-10-20)` line appended to Figure 7's 13.10 blockquote + new tail comment (archival comment left last); (b) `D6.2-Overview.md` — same Update line + change-log row inserted directly above the 13.10 Figure-7 row; (c) Overview's stale analysis annotation above the fig embed — "(the current pipeline has no EA/MCP server…)" — amended to the exclusive/optional-EA canon wording (annotations correctable, delivered text untouched).

## Pitfalls

- **Voluntary omission is NOT automatically staleness — family parity is the tiebreaker**: an EA-silent layer label is defensible as default-state, but when EVERY sibling figure in the same doc set already marks the optional EA path (Fig 2 sublines, Fig 4 box, Fig 5 dual-DB, Fig 5/6 memory), the only unmarked member is stale by omission. Check same-family same-day updates before declaring a default-state figure current.
- No EA MCP in the visible box as a drawn component — a plain sublabel line suffices for the user-guide perspective; a full drawn "(optional)" box would over-detail a simplified user-flow figure (Figure-4 precedent applies only because architecture IS its subject).
- Console greps of SVG sources match HTML comments before rendered text — regex labels like `EA MCP` hit the dated comment first; capture with the literal sublabel string or anchored `>` context when asserting.
- Overview also carries AI-written *analysis annotations* in italics outside the delivered text (parenthetical above "How It Works") — these ARE editable when the canon they describe changes; do not confuse them with delivered study prose.
- "11-Step Skills Pipeline" in the AI Agent box remains correct despite 5/5b split (5b is an EA-mode subline, not a 12th step) and despite Step 0 config injection (cross-cutting; not drawn in user-guide-level figures, consistent with the T6-1 family decision).
