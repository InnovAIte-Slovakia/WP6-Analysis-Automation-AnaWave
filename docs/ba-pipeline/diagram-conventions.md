# Diagram Conventions (Mermaid default; EA optional)

The BA pipeline is **Mermaid-first**: architecture is expressed as Mermaid fenced blocks in `.md` diagram files. Enterprise Architect is optional — enabled per project via the Enterprise Architect (EA MCP) section in `ba-pipeline-instructions.md`; Mermaid remains the default and the source of truth when EA is not configured. This document summarizes the conventions for creating, analyzing, and changing those files.

Canonical skill: `create-diagrams-in-mermaid` (create) / `analyze-mermaid-diagrams` (analyze) / `propose-model-changes` (change).

### EA mode (Available: Yes)

Step 5 is **exclusive by EA availability**. When the injected Enterprise Architect (EA MCP) section has `**Available:** Yes`, Step 5 runs ONLY `create-diagrams-in-ea`: the three diagrams are authored in the **EA Test package** (naming `UC_[ID] — [Description]`, `BPMN_[ID] — [Process]`, `SEQ_[ID] — [Interaction]`) and NO Mermaid `.md` copies are produced — `create-diagrams-in-mermaid` is not run and this document does not describe the EA-mode diagram deliverable (diagram review happens in EA; git-diff review of diagrams exists only in Mermaid mode). Step 5 EA creation is delegated to `impact-analyst` (all `ea_*` operations stay confined there) and an unreachable EA MCP STOPs the step — never silently fall back to Mermaid and never produce a markdown "manual creation" document. When EA Available: No (default), Step 5 is Mermaid-only and this document is the complete convention set.

---

## 1. Deliverable and file naming

Each diagram is exactly **one standalone `.md` file** containing one or more ```` ```mermaid ```` fenced blocks.

| Diagram | Mermaid type | File pattern |
|---------|--------------|--------------|
| Use Case | `flowchart LR` (approximation) | `UC-[ID]-diagram.md` |
| BPMN-style process | `flowchart TD` (approximation) | `BPMN-[ID]-process.md` |
| Sequence | `sequenceDiagram` (native) | `SEQ-[ID]-interaction.md` |

- **Deliverable runs** write into the CHR work folder (per config "Where Things Are") — Mermaid mode only (EA Available: No). In EA mode (EA Available: Yes) Step 5 produces EA Test-package diagrams and no Mermaid `.md` files (exclusive by EA availability).
- **Test/development runs** always write to the sandbox `/tmp/kilo/mermaid-test/` — never into the CHR work folder unless the run is an approved deliverable. If the injected config defines a diagram sandbox folder, it overrides this default.
- **Priority rule:** always produce real, renderable Mermaid code — never a textual "diagram description" without a ```` ```mermaid ```` block.

### Fidelity note
The Mermaid Use Case diagram approximates native UML use-case notation, and the BPMN-style flowchart approximates pools/lanes. **Sequence diagrams are native and complete.** State the approximation explicitly in run reports.

---

## 2. Element identity — `filepath#nodeID`

The architecture source of truth is the Mermaid fenced blocks in the `.md` files. Element identity is:

```
<diagram-file>#<nodeID>      e.g.  UC-042-diagram.md#uc1
```

- **No GUIDs, no MCP.** Node IDs stay **ASCII**; document-language text (with diacritics) appears only inside quoted labels.
- `analyze-mermaid-diagrams` (Step 6) builds the **Element Registry** — each affected element keyed by `filepath#nodeID`, with type, label, and diagram file.
- `propose-model-changes` (Step 8) applies node/edge changes to those files via the `edit` tool, keyed by `filepath#nodeID`.
- In EA mode (EA Available: Yes), the EA model element identity is the **EA GUID** (the model-keyed counterpart of `filepath#nodeID`); the EA diagrams in the Test package are the sole Step-5 output and the diagram work is keyed by EA GUID — **no Mermaid `.md` files exist in EA mode** (exclusive by EA availability).

---

## 3. Authoring conventions

- **One diagram type per fenced block.** Do not mix `flowchart` and `sequenceDiagram` content.
- **Declare direction explicitly** on the first line: `flowchart LR` / `flowchart TD`.
- **Quote labels** containing parentheses, colons, commas or special characters: `id["Label (text)"]`.
- **`end` is a reserved word** in flowcharts — never use it as a node ID. Use `fin`/`e1`; the node may still display the label "End": `fin(["End"])`.
- **System boundary:** wrap use-case nodes in a `subgraph System["System name"]`.
- **Language:** diagram labels follow the document language from config; node IDs remain ASCII.
- **Balanced subgraphs / brackets**, intact fences, no `end` node IDs.

---

## 4. Validation

Two levels, in order:

1. **`mmdc` render check (preferred, permission-enabled):** if `mermaid-cli` is installed (`command -v mmdc`), render each file once and inspect for errors:
   ```bash
   mmdc -i UC-042-diagram.md -o /tmp/kilo/mermaid-test/UC-042-diagram.png
   ```
   Install with `npm install -g @mermaid-js/mermaid-cli`. On the current machine `mmdc` is **not installed**.
2. **Syntax self-review checklist (mandatory fallback):** when `mmdc` is unavailable, run the checklist on every fenced block. This is **not optional**:
   - [ ] First non-empty line declares exactly one diagram type
   - [ ] Node IDs are ASCII; diacritics only inside quoted labels
   - [ ] Every subgraph is terminated; brackets balanced
   - [ ] No `end` node ID
   - [ ] Labels with special characters are quoted

> Mermaid render failures are easy to miss in review (a broken block just shows as plain text). The self-review checklist is the active safeguard until `mmdc` is installed.

---

## 5. Change baseline (git)

For complex CHRs, before Phase-3 delegation the **orchestrator commits** the diagram `.md` files to git (issue reference `#NNN` in the first line) — **Mermaid mode only (EA Available: No; exclusive by EA availability)**. In the default Mermaid mode that commit is the **change baseline** for Step 8. The `impact-analyst` applies changes on top of this baseline and runs **no git commands** itself. In EA mode (EA Available: Yes) no Mermaid `.md` files are produced and there is no diagram commit; the model-change baseline is instead the EA package baseline created by the `impact-analyst` via `ea_create_baseline` on the affected EA package **before the first write**.

---

## Related

- [`../../skills/create-diagrams-in-mermaid/SKILL.md`](../../skills/create-diagrams-in-mermaid/SKILL.md) — full creation skill
- [`../../skills/analyze-mermaid-diagrams/SKILL.md`](../../skills/analyze-mermaid-diagrams/SKILL.md) — analysis skill
- [`../../skills/propose-model-changes/SKILL.md`](../../skills/propose-model-changes/SKILL.md) — change skill
- [`workflow/BA-workflow-complete-process-v2-en.md`](workflow/BA-workflow-complete-process-v2-en.md) — Steps 5, 6, 8
- [`../AnaWave/media/MERMAID-INTEGRATION-diagram.md`](../AnaWave/media/MERMAID-INTEGRATION-diagram.md) — integration diagram

*Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model deepseek-v4.1-flash*
