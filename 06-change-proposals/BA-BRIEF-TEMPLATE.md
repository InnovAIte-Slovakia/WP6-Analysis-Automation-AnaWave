# Template: Business Analysis Brief (BA Brief)

**Version:** 1.0
**Date:** [YYYY-MM-DD]
*Generated/modified by AI Kilo Code*

> **Universal template.** Project-specific values are read from `ba-pipeline-instructions.md`
> (*Project Identity* — project name, client, **document language**; *Where Things Are* —
> folders and business vocabulary). Fill in only the `[square-bracket]` placeholders and write the
> final document in the configured **Document language**.

---

## 1. Document Identification

| Field | Value |
|-------|-------|
| **Document ID** | [BA Brief ID pattern from config → *Naming Conventions*] |
| **CHR ID** | [Change request ID pattern per project] |
| **Requirement name** | [Change request name] |
| **Version** | 1.0 |
| **Created on** | YYYY-MM-DD |
| **Author** | [Name/role] |
| **Status** | Draft / In analysis / Approved |
| **Priority** | Low / Medium / High / Critical |

---

## 2. Problem Statement

### 2.1 Current State (As-Is)
[Describe the current state of the process/system. What is the problem? Where does it occur? Who
is affected?]

### 2.2 Target State (To-Be)
[Describe the required state after the change is implemented. What changes? Which problem is
solved?]

### 2.3 Business Pain Points
- [Pain point 1]
- [Pain point 2]
- [Pain point 3]

---

## 3. Scope

### 3.1 In Scope

| Item | Description | UC/Activity |
|------|-------------|-------------|
| [1] | [Description] | [UC ID] |
| [2] | [Description] | [Activity] |
| [3] | [Description] | [UI screen] |

### 3.2 Out of Scope

| Item | Reason for Exclusion |
|------|----------------------|
| [Item 1] | [Reason] |
| [Item 2] | [Reason] |

---

## 4. Logic Flow

### 4.1 Current State (As-Is)

```
[START]
   │
   ▼
[Activity / Screen 1]
   │
   ▼
[Activity / Screen 2]
   │
   ▼
[END]
```

### 4.2 Target State (To-Be)

```
[START]
   │
   ▼
[Activity / Screen 1]
   │
   ▼
┌───┴───┐
│       │
[Validation]    [Alternative]
│       │
└───┬───┘
   │
   ▼
[Activity / Screen 2]
   │
   ▼
[END]
```

### 4.3 Validation Logic (if relevant)

| Case | Validation | Expected Output |
|------|------------|-----------------|
| [1] | [Rule] | [Result] |
| [2] | [Rule] | [Result] |

---

## 5. Functional Requirements

| ID | Requirement | Description | Priority |
|----|-------------|-------------|----------|
| FR-001 | [Name] | [Detailed description] | Must Have |
| FR-002 | [Name] | [Detailed description] | Should Have |
| FR-003 | [Name] | [Detailed description] | Could Have |

> The canonical FR/NFR artifact is the standalone file produced in the requirements step; this
> section is an informative summary only.

---

## 6. Non-Functional Requirements

### 6.1 Performance

| ID | Requirement | Target |
|----|-------------|--------|
| NFR-001 | [Response time] | < [X] ms |
| NFR-002 | [Load time] | < [X] s |

### 6.2 Security

| ID | Requirement | Target |
|----|-------------|--------|
| NFR-003 | [Authorization] | Authorized role only |
| NFR-004 | [Audit] | Change logging |

### 6.3 Other

| ID | Requirement | Target |
|----|-------------|--------|
| NFR-005 | [Language] | Messages in the configured **Document language** |
| NFR-006 | [Compatibility] | [Supported browsers from project requirements] |

---

## 7. Definition of Done

### 7.1 Acceptance Criteria

| ID | Criterion | Measurable Indicator |
|----|-----------|----------------------|
| AC1 | [Criterion 1] | [Indicator] |
| AC2 | [Criterion 2] | [Indicator] |
| AC3 | [Criterion 3] | [Indicator] |

### 7.2 Technical Criteria

| ID | Criterion | Measurable Indicator |
|----|-----------|----------------------|
| TC1 | [Criterion 1] | [Indicator] |
| TC2 | [Criterion 2] | [Indicator] |

---

## 8. Risks and Assumptions

### 8.1 Risks

| ID | Risk | Likelihood | Impact | Measure |
|----|------|------------|--------|---------|
| R1 | [Risk] | Low/Medium/High | Low/Medium/High | [Measure] |
| R2 | [Risk] | Low/Medium/High | Low/Medium/High | [Measure] |

### 8.2 Assumptions

| ID | Assumption | Valid |
|----|------------|-------|
| A1 | [Assumption] | Yes/No/To verify |
| A2 | [Assumption] | Yes/No/To verify |

---

## 9. Related Documents

| Document | Type | Location |
|----------|------|----------|
| [Document 1] | Use Case | [use-case / CR folder from config → *Where Things Are*] |
| [Document 2] | Decision | [decisions folder from config → *Where Things Are*] |
| [Document 3] | Vocabulary | [business vocabulary file from config → *Where Things Are*] |

---

## 10. Attachments (optional)

- Attachment A: [Name]
- Attachment B: [Name]
- Attachment C: [Name]

---

## 11. Next Steps

| # | Activity | Status |
|---|----------|--------|
| 1 | Create BA Brief | ✅ Done |
| 2 | Requirements elicitation (FR/NFR) | ⏳ Pending |
| 3 | Architecture diagram analysis (Mermaid) | ⏳ Pending |
| 4 | Impact identification (DB/BL/UI) | ⏳ Pending |
| 5 | Solution proposal | ⏳ Pending |
| 6 | Use case document | ⏳ Pending |
| 7 | Diagram creation | ⏳ Pending |
| 8 | Change proposal | ⏳ Pending |
| 9 | Developer assignment | ⏳ Pending |
| 10 | Test cases | ⏳ Pending |

---

*Generated/modified by AI Kilo Code*
