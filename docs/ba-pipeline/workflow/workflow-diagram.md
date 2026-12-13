# BA Pipeline — Workflow Diagram (Agents, Skills, Human Gates)

Visual overview of the end-to-end BA pipeline: primary agent, subagents, inline skills,
human approval gates, and feedback loops.

<!-- Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model litellm/deepseek-v4.1-flash -->

```mermaid
flowchart TD
    User([Business Analyst / User]) --> ORCH

    subgraph ORCH["🟩 ba-orchestrator (primary agent)"]
        direction TB
        S0["Step 0: Read ba-pipeline-instructions.md\n(inject config downstream)"]
        S0 --> CLS{"CHR Complexity\nSimple vs Complex"}
        CLS --> S1
    end

    subgraph P1["PHASE 1 — Discovery (inline skills)"]
        S1["Step 1 · ana-doc-guard\ncomplexity + doc map"]
        S2["Step 2 · read-change-request-specification\n→ BA Brief"]
        S3["Step 3 · elicit-requirements\n→ FR/NFR table"]
        S1 --> S2 --> S3
    end

    S3 --> G1{{"🚦 HUMAN GATE 1\nReview BA Brief + FR/NFR"}}
    G1 -->|changes| S2
    G1 -->|approved| P2

    subgraph P2["PHASE 2 — UC Design (inline skills)"]
        S4["Step 4 · write-use-cases\n→ UC-[ID]-*.docx"]
        S5["Step 5 · create-diagrams-in-mermaid (EA No)\nOR create-diagrams-in-ea (EA Yes)\n— exclusive by EA availability\n(Complex only)\n→ UC/BPMN/SEQ .md (EA No) / EA Test package (EA Yes)"]
        S4 -.->|iteration 4↔3| S3
        S4 --> S5
    end

    S5 --> G2{{"🚦 HUMAN GATE 2\nReview UC docs + diagrams"}}
    G2 -->|changes| S4
    G2 -->|approved| COMMIT["commit diagram baseline\n(Mermaid mode only — EA mode: no .md\nfiles; issue ref #NNN)"]

    COMMIT --> P3

    subgraph P3["PHASE 3 — Impact Analysis (subagent)"]
        direction TB
        IA["🟨 impact-analyst"]
        S6["Step 6 · analyze-mermaid-diagrams (EA No) OR analyze-ea-model (EA Yes) — exclusive\n→ Element Registry"]
        S7["Step 7 · identify-impact-analysis\n→ UI/BL/DB Impact Lists"]
        S8["Step 8 · propose-model-changes\n→ applies edits to .md"]
        S6 --> S7 --> S8
        IA --- S6
    end

    S7 -.->|optional 7A| UIV["🟦 ui-verifier\nStep 7A · playwright-analysis"]
    UIV -.-> S8

    S8 --> LOOP{"⚠️ NEW_UC_DEPENDENCY\nflag?"}
    LOOP -->|yes: 7→4 loop| S4
    LOOP -->|no| G3{{"🚦 HUMAN GATE 3\nApprove Impact Lists"}}

    G3 -->|changes| IA
    G3 -->|approved| P4

    subgraph P4["PHASE 4 — Delivery (subagent, leaf)"]
        direction TB
        DA["🟪 delivery-agent"]
        S9["Step 9 · create-solution-proposal\n→ client proposal"]
        S10["Step 10 · create-dev-assignment\n→ DEV task"]
        S11["Step 11 · write-test-cases\n→ TC doc"]
        S9 --> S10 --> S11
        DA --- S9
    end

    S11 --> VER["🔎 Post-Dispatch Verification\n(skill load · paths · naming)"]
    VER --> OUT([📦 Deliverables: Proposal · Dev Assignment · Test Cases])

    %% Databases / external
    S7 -.->|db-guru / mongo-guru| DB[("SQL DB / MongoDB")]
    UIV -.-> PW[["Playwright browser"]]
    S6 -.-> ARCH[("Architecture .md\ndiagrams")]

    classDef primary fill:#10B981,stroke:#065f46,color:#fff
    classDef sub fill:#fde68a,stroke:#92400e,color:#000
    classDef gate fill:#fca5a5,stroke:#7f1d1d,color:#000
    classDef skill fill:#dbeafe,stroke:#1e40af,color:#000
    class ORCH primary
    class IA,DA,UIV sub
    class G1,G2,G3 gate
    class S1,S2,S3,S4,S5,S6,S7,S8,S9,S10,S11 skill
```

## Legend

| Symbol | Meaning |
|--------|---------|
| 🟩 | Primary agent (`anawave/primary/ba-orchestrator`) |
| 🟨 🟦 🟪 | Subagents (`impact-analyst`, `ui-verifier`, `delivery-agent`) |
| 🚦 | Human approval gate (pipeline stops) |
| Blue boxes | Skills (inline for Phases 1–2, delegated for Phases 3–4) |
| Solid arrows | Forward flow |
| Dotted arrows | Optional / feedback / external |

## Key Flows

- **Two paths** — Simple: `1→2→3→4→[7]→[9→10]`; Complex: `1→2→3→4→5→[6→7→7A→8]→[9→10→11]`
- **3 human gates** — after Phase 1, after Phase 2, after Phase 3; nothing proceeds without explicit user confirmation
- **2 feedback loops** — `4↔3` (UC reveals missing requirements) and `7→4` (`⚠️ NEW_UC_DEPENDENCY` flag)
- **Leaf nodes** — `delivery-agent` and `ui-verifier` cannot spawn further subagents
- **Skill order** — Phase 1–2 skills run inline in the orchestrator; Phase 3–4 skills run inside the delegated subagents
- **Step 5 exclusive output** — the diagram deliverable is chosen EXCLUSIVELY by EA availability: EA Available: No (default) → `create-diagrams-in-mermaid` writes the three `.md` copies in the orchestrator (and the diagram baseline commit is made); EA Available: Yes → ONLY `create-diagrams-in-ea` runs (delegated to `impact-analyst`, authors the diagrams in the EA Test package; all `ea_*` stays in the subagent) and NO `.md` copies are produced

## Related Files

- [`BA-workflow-complete-process-v2-en.md`](./BA-workflow-complete-process-v2-en.md) — Full workflow reference
- [`../../../agents/primary/ba-orchestrator.md`](../../../agents/primary/ba-orchestrator.md) — Orchestrator agent definition

*Generated/modified by AI Kilo Code 7.4.22-gratex-016, used model litellm/deepseek-v4.1-flash*
