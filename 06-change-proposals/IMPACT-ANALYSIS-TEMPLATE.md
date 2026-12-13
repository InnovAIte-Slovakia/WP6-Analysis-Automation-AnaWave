# Impact Analysis — [CHR ID]

**Title:** [Brief change title]
**CHR ID:** [CHR ID per project]
**Date:** [YYYY-MM-DD]
**Complexity:** [Simple / Complex]

*Generated/modified by AI Kilo Code*

> **Universal template** — all project-specific values (database/schema name, UI and BL
> projects/packages, naming conventions, file paths) are read from `ba-pipeline-instructions.md`
> (sections *Where Things Are*, *Naming Conventions*, *Tools and Integrations*). Fill in only the
> placeholders in `[square brackets]`. Write the final document in the configured **Document
> language**.
>
> **Architecture:** elements are obtained by **repository analysis** (source code, DB, Mermaid
> diagram `.md` files — Step 6 `analyze-mermaid-diagrams`, Element Registry with identity
> `filepath#nodeID`).

---

## 1. Summary

[2–3 sentences: what the CHR brings, key findings of the repository analysis (key existing tables,
UCs, affected elements `filepath#nodeID`). No details — foundation only.]

---

## 2. Use Cases Impacted

| UC | Type | Name | Element (repo) | Change |
|----|------|------|----------------|--------|
| [UC ID] | NEW / MODIFICATION | [name] | [filepath#nodeID] | [briefly what changes] |

> **Note:** The *Element (repo)* column references an element from the Element Registry built by
> analyzing the Mermaid diagram files in the repository (`filepath#nodeID`, e.g.
> `UC-042-diagram.md#uc1`). If the element does not exist yet (new UC), enter `—` or the planned
> `filepath#nodeID`.

---

## 3. Database Impact

**Schema:** [schema / database name from config]

> Verify the existing structure with the DB skill assigned in config (`db-guru` for SQL/relational
> DB, `mongo-guru` for MongoDB) — not by guesswork.

### 3.1 New Tables
| Table | Purpose | Key columns |
|-------|---------|-------------|
| `[table]` | [purpose in 1 sentence] | [PK + most important FK/data] |

### 3.2 Modified Tables
| Table | Change | Key detail |
|-------|--------|------------|
| `[table]` | [adding column / constraint / index] | [exact column name, type, FK target] |

> **Note:** Naming of tables/columns and related objects (views, indexes, procedures, temporal
> variants — if the project uses them) follows the conventions from config. Full DDL belongs in the
> Change Proposal (developer assignment), not here. A fundamental fact about the structural change
> suffices.

---

## 4. Business Logic Impact

**Package / namespace:** [BL code package / namespace from config]

### 4.1 New Classes
| Class | Layer | Key methods |
|-------|-------|-------------|
| `[XxxService]` | [layer] | `method1(...)`; `method2(...)` |
| `[Xxx…]` | [layer] | `...` |

### 4.2 Modified Classes
| Class | Method change | Purpose |
|-------|---------------|---------|
| `[XxxService]` | `+ newMethod(...)` | [why] |

> **Note:** Class names, layers, and suffixes follow the BL naming conventions from config (no
> fixed project suffixes in the template). **BL methods must not be guessed** — provide the exact
> service name, method, and route from the Service Map (see `identify-impact-analysis`). Full
> signatures/DTOs belong to the developer assignment; class names and key methods suffice here.

---

## 5. User Interface Impact

**Project:** [UI project from config]

### 5.1 New Components
| Component File | Class Name | Type | Brief description |
|----------------|------------|------|-------------------|
| `[xxx-page]` | `[XxxPage]` | New | [1 sentence] |
| `[xxx-store/state]` | `[XxxStore]` | New | [1 sentence — only if the project uses state management] |

### 5.2 Modified Components
| Component File | Class Name | Change |
|----------------|------------|--------|
| `[xxx-page]` | `[XxxPage]` | [briefly what changes] |

**Route paths:** `[route]`
**Key localization keys:** `[per project localization convention from config]` → [value] (if the
project uses localization)

---

## 6. Integration Impact

[NO / YES + with which system and how. Compare concrete interfaces/XSD/APIs with the integration
specifications folder from config (*Where Things Are* → Integration specifications).]

---

## 7. Risks & Dependencies

| ID | Risk | Likelihood | Impact | Mitigation |
|----|------|------------|--------|------------|
| R1 | [risk] | [High/Medium/Low] | [High/Medium/Low] | [mitigation] |

---

## 8. New UC Dependencies

⚠️ **NEW_UC_DEPENDENCY: [UC name]**
[Why the dependency arises, what needs to be added]

---

*Generated/modified by AI Kilo Code*
