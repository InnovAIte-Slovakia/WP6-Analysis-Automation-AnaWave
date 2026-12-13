# Guide: How to Create a "Change Proposal" Document

*Generated/modified by AI Kilo Code*

> **Universal template.** Every project-specific value is read from `ba-pipeline-instructions.md`:
> *Project Identity* (project name, client organization, vendor/developer, **document language**),
> *Where Things Are* (folders, vocabulary, integrated specifications), *Templates*, *Naming
> Conventions*, *Proposal Document Section Names*, *Legal and Branding*. Write the final document
> in the configured **Document language**.

---

## Introduction

This document is a guide for creating "Change Proposal" documents in the **[project name from
config]** project. A Change Proposal is a formal document describing requirements for changes to
the **[project name from config]** information system.

---

## Purpose of the Change Proposal

A Change Proposal serves to:

1. **Document requirements** — clearly and structurally describe what is to change
2. **Justify changes** — explain why the changes are needed
3. **Technical specification** — detailed description of the implementation
4. **Change management** — track the status and approval of changes
5. **Communication** — inform all stakeholders

---

## Document Structure

### 1. Document Identification

This section contains the basic metadata of the document:

- **Document type**: Always "Change Proposal"
- **Version**: Initial version is 1.0, incremented with each significant change (1.1, 1.2, 2.0, etc.)
- **Created on**: The date the document was first created
- **Prepared by**: Name and title of the author
- **Reviewed by**: Name and title of the reviewer
- **Last modified on**: The date of the last change
- **Status**: Current status (Draft, For approval, Approved, Implemented)

**Example:**
```
Version: 1.1
Created on: 16.9.2025
Prepared by: [Author name and title]
Reviewed by: [Reviewer name and title]
Last modified on: 23.9.2025
Status: Approved
```

### 2. Organizational Data

Identification of the department or branch submitting the requirement:

- **Department/Branch**: Name of the organizational unit
- **Address**: Full address (street, number, postal code, city)

**Example:**
```
Department: [Department name]
Address: [Street and number, postal code, city]
```

### 3. Table of Contents

A list of all requirements in the document with links to the relevant sections. Enables quick
navigation.

**Example:**
```
1. [Requirement-ID]: [Short requirement title]
2. [Requirement-ID]: [Short requirement title]
3. [Requirement-ID]: [Short requirement title]
```

### 4. List of Figures

A list of all images, diagrams and schemas in the document with their descriptions.

**Example:**
```
- Fig. 1 [Screen name]
- Fig. 2 [Screen name]
- Fig. 3 [Screen name]
```

### 5. Change Requirements

This is the main part of the document. Each requirement is structured as follows:

#### 5.1 Requirement Number and Name

Each requirement has:
- **Number**: per the Requirement-ID pattern from config (for example `<PREFIX>-[number]`)
- **Name**: A short, clear requirement title

#### 5.2 Assignment

A clear and concrete description of what is to change. It should contain:

- **What is to change**: The specific functionality, screen or process
- **Why it is to change**: Reasons (user requirement, defect, improvement)
- **Who requests it**: Which department or branch
- **What the expected outcome is**: What the result of the change should be

**Example:**
```
Assignment: [Concrete description of the requested change and the expected outcome.]

Based on the requirement, the following will be added to the [activity/process name]:
[functionality description].
```

#### 5.3 Justification

Explanation of the reasons for the change and the context in which it is required.

#### 5.4 System Impact

Description of the impact on:
- Existing processes
- Users and their roles
- Other parts of the system
- Performance and security

#### 5.5 [Implementation section name from config → Proposal Document Section Names]

This subsection contains:

**Graphical description:**
- Images, diagrams, screenshots
- Use case diagrams
- Process (BPMN) diagrams
- Data-flow schemas

**Textual description:**
- Detailed description of the changes
- Steps to be performed
- Screens to be modified
- New functionality
- Validations and rules

**Model (Use Case):**
- Structured use case description
- Goal, actors, trigger
- Activity description (steps)
- Extensions and variations
- Priority, duration, frequency

**Implementation:**
- User interface (UI) changes
- Business logic changes
- Database changes
- Integration changes

### 6. Change Summary

A table of all requirements and their basic characteristics:

| Requirement | Change type | Priority | Effort | Status |
|-------------|-------------|----------|--------|--------|
| [Requirement-ID] | UI | Medium | 8 h | Approved |
| [Requirement-ID] | UI | Medium | 4 h | Approved |

### 7. Risks and Mitigation

A table identifying potential risks and how to mitigate them:

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| The change may affect performance | Medium | High | Performance testing |
| Compatibility with other modules | Low | Medium | Integration testing |

### 8. Testing

Description of the test strategy:

- **Test strategy**: How the changes will be tested
- **Test scenarios**: Concrete scenarios to test
- **Acceptance criteria**: What must be met for the change to be accepted

### 9. Implementation Schedule

A table with the implementation phases:

| Phase | Start date | End date | Responsible |
|-------|------------|----------|-------------|
| Design and approval | [DD.MM.YYYY] | [DD.MM.YYYY] | [Name] |
| Implementation | [DD.MM.YYYY] | [DD.MM.YYYY] | Dev team |
| Testing | [DD.MM.YYYY] | [DD.MM.YYYY] | QA team |
| Deployment | [DD.MM.YYYY] | [DD.MM.YYYY] | Ops team |

### 10. Notes and Comments

Other relevant information:
- Open questions
- Comments from stakeholders
- Additional notes

### 11. Attachments

A list of attachments:
- Attachment 1: Detailed specifications
- Attachment 2: Screen mock-ups
- Attachment 3: Database schemas

### 12. Approval

A table with the signatures of the persons who approved the document:

| Role | Name | Signature | Date |
|------|------|-----------|------|
| Author | [Name] | _____ | [DD.MM.YYYY] |
| Reviewer | [Name] | _____ | [DD.MM.YYYY] |
| Head of department | [Name] | _____ | [DD.MM.YYYY] |
| Project manager | [Name] | _____ | [DD.MM.YYYY] |

### 13. Legal Notice

The legal notice configured in *Legal and Branding* (copyright, confidentiality, vendor contact).

---

## Writing Guidelines

### Language

- **Language**: the **Document language** from config (all headings, body text and labels)
- **Style**: Formal, professional
- **Tone**: Neutral, objective

### Formatting

- **Headings**: Hierarchical (H1, H2, H3, etc.)
- **Lists**: Bullets or numbered lists
- **Tables**: Clearly structured with headers
- **Images**: High quality, with captions

### Clarity and Precision

- Use clear and simple language
- Avoid unnecessary abbreviations
- Define all technical terms
- Be concrete and specific

### Consistency

- Use consistent formatting
- Follow the same style throughout the document
- Use consistent terminology (see the business vocabulary file from config)

---

## Practical Examples

### Example 1: Simple UI change

**Requirement:** Add a button to a screen

```
[Requirement-ID]: [Screen name] — add print capability

Assignment: Allow the user to print the result even when the record is not collected.

Implementation:
- User interface: Add a "Print" button to the screen
- Business logic: Implement a method to generate the document
- Database: No changes
```

### Example 2: Complex change with a new use case

**Requirement:** New alert in the system

```
[Requirement-ID]: [Alert name]

Assignment: Notify the [role] and the [role] about [condition].

Implementation:
- User interface: New section in the Alert module
- Business logic: New service to load alerts
- Database: New alert category in the code list
- Use Case: [UC ID per Use Case ID Scheme from config] — [UC name]
```

---

## Pre-submission Checklist

Before submitting the document, verify:

- [ ] All requirements are clearly described
- [ ] All images are included and have captions
- [ ] All use case models are complete
- [ ] All tables are correctly formatted
- [ ] All dates are filled in
- [ ] All authors and reviewers are identified
- [ ] The document is in the configured **Document language**
- [ ] All abbreviations are explained
- [ ] All attachments are included
- [ ] The document is approved by all required persons

---

## Frequently Asked Questions (FAQ)

**Q: How often is the document version updated?**
A: The version is incremented with each significant change. Minor changes (corrections, additions)
are made without a version change.

**Q: Who should be the author of the document?**
A: The author is the person who prepared the requirement. Usually an analyst or project lead.

**Q: How long should the document be?**
A: Depends on the number of requirements. A simple document with 1–2 requirements may be 5–10
pages. A complex document with 10+ requirements may be 30–50 pages.

**Q: What if a requirement has no use case?**
A: Not all requirements need a use case. If the change is simple (for example, changing a button
colour), a textual description suffices.

**Q: How is document approval managed?**
A: The document is sent to all stakeholders for approval. Each person signs the approval table.

---

## References

- **Document template**: [solution proposal template path from config → *Templates*]
- **Example document**: [example proposal path from config → *Where Things Are*]
- **Business vocabulary**: [business vocabulary file from config → *Where Things Are*]
- **Use case template**: [use case template path from config → *Templates*]

---

## Contact and Support

If you have questions or need help creating a Change Proposal, contact:

- **Project manager**: [Name and contact]
- **Lead analyst**: [Name and contact]
- **Head of department**: [Name and contact]

---

*Generated/modified by AI Kilo Code*

*This document is part of the [project name from config] documentation and should be kept up to date.*
