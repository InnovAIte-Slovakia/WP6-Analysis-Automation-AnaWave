# Change Proposal — Document Template

*Generated/modified by AI Kilo Code*

> **Universal template.** Every project-specific value is read from `ba-pipeline-instructions.md`:
> *Project Identity* (project name, client organization, vendor/developer, **document language**),
> *Proposal Document Section Names*, *Legal and Branding*, *Where Things Are*, *Naming Conventions*.
> Fill in only the `[square-bracket]` placeholders. Write the final document in the configured
> **Document language**.

---

## Document Identification

| Attribute | Value |
|-----------|-------|
| **Document type** | Change Proposal |
| **Version** | 1.0 |
| **Created on** | [DD.MM.YYYY] |
| **Prepared by** | [Name and title of author] |
| **Reviewed by** | [Name and title of reviewer] |
| **Last modified on** | [DD.MM.YYYY] |
| **Status** | [Draft / For approval / Approved / Implemented] |

---

## Organizational Data

**Department / Branch:**
[Name of the requesting organizational unit]

**Address:**
[Street, number]
[Postal code, City]

---

## Table of Contents

1. [Requirement name 1](#requirement-1-requirement-name)
2. [Requirement name 2](#requirement-2-requirement-name)
3. [Requirement name N](#requirement-n-requirement-name)

---

## List of Figures

- Fig. 1 [Figure description]
- Fig. 2 [Figure description]
- Fig. N [Figure description]

---

## Change Requirements

### Requirement 1: [Requirement name]

**Requirement number:** [Requirement-ID pattern from config — e.g. `<PREFIX>-[number]`]

**Assignment:**
[Clear and concrete description of what is to change. The description should cover:
- What is to change
- Why it is to change
- Who requests it
- What the expected outcome is]

**Justification:**
[Explanation of the reasons for the change, and the context in which it is required]

**System Impact:**
[Description of the impact on the existing system, processes and users]

---

#### [Implementation section name from config → Proposal Document Section Names]

**Graphical description:**

[Insert an image or diagram illustrating the change]

Fig. X: [Figure description]

**Textual description:**

[Detailed textual description of the implementation, including:
- Steps to be performed
- Screens to be modified
- Functionality to be added
- Validations and rules to be implemented]

**Model (Use Case):**

```
UC_[ID per Use Case ID Scheme from config]

Name: [Use case name]

Goal: [What is to be achieved]

Scope & Level: [Organization level from config / project-specific]

Preconditions: [What must be true before starting]

Postcondition — success: [State after successful execution]

Postcondition — failure: [State after unsuccessful execution]

Actor: [Who performs the activity]

Trigger: [What starts the activity]

Activity description:
1. [Step 1]
2. [Step 2]
3. [Step N]

Extensions:
2.a [Alternative flow]
3.b [Another alternative flow]

Variations: [Other variations]

Priority: [High / Medium / Low]

Duration: [Estimated time]

Frequency: [How often it is performed]

Parent UC: [If applicable]

Child UC: [If applicable]

Contact: [Responsible person]

Secondary actors: [Other participants]

Open issues: [If any]
```

**Implementation:**

> 📌 *This document is intended for the client ([client organization from config]). The
> Implementation section describes WHAT the change concerns at the level of system areas —
> without technical details (no class names, SQL, file paths or frameworks). Technical details
> belong in the Developer Assignment (DEV document).*

This requirement will require the following changes:

**[Implementation section name from config]:**

**User interface:**
- [Description from the user's perspective: which new screen/form/activity is added, which existing one changes]
- [Example: "A new activity will be added to the system menu, available to the [role] role."]
- [Example: "The new form allows entering the effective date, change type, and confirming the save."]

**Business logic:**
- [Description from the system-behaviour perspective: which rules, validations and processing will be implemented]
- [Example: "The system validates mandatory fields and transactionally saves the change."]
- [Example: "Access to the activity is governed by the permission for the relevant role."]

**Database:**
- [Description from the data-record perspective: which new information the system will store]
- [Example: "Records will be extended with the effective date and change type."]
- [Example: "Every change is audited — the system records who made it and when."]

**Integrations:**
- [Description of the impact on integrations with external systems, if any]
- [If none: "No changes — the requirement does not require integration with external systems."]

---

### Requirement 2: [Requirement name]

[Repeat the structure from Requirement 1]

---

### Requirement N: [Requirement name]

[Repeat the structure from Requirement 1]

---

## Change Summary

| Requirement | Change type | Priority | Estimated effort | Status |
|-------------|-------------|----------|------------------|--------|
| [Requirement-ID] | [UI / DB / Logic / Integration] | [High / Medium / Low] | [h] | [Draft / Approved] |
| [Requirement-ID] | [UI / DB / Logic / Integration] | [High / Medium / Low] | [h] | [Draft / Approved] |
| [Requirement-ID] | [UI / DB / Logic / Integration] | [High / Medium / Low] | [h] | [Draft / Approved] |

---

## Risks and Mitigation

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| [Risk 1] | [High / Medium / Low] | [High / Medium / Low] | [How to avoid it] |
| [Risk 2] | [High / Medium / Low] | [High / Medium / Low] | [How to avoid it] |
| [Risk N] | [High / Medium / Low] | [High / Medium / Low] | [How to avoid it] |

---

## Testing

**Test strategy:**
[Description of how the changes will be tested]

**Test scenarios:**
1. [Scenario 1]
2. [Scenario 2]
3. [Scenario N]

**Acceptance criteria:**
- [ ] Criterion 1
- [ ] Criterion 2
- [ ] Criterion N

---

## Implementation Schedule

| Phase | Start date | End date | Responsible |
|-------|------------|----------|-------------|
| Design and approval | [DD.MM.YYYY] | [DD.MM.YYYY] | [Person] |
| Implementation | [DD.MM.YYYY] | [DD.MM.YYYY] | [Person] |
| Testing | [DD.MM.YYYY] | [DD.MM.YYYY] | [Person] |
| Deployment | [DD.MM.YYYY] | [DD.MM.YYYY] | [Person] |

---

## Notes and Comments

[Other relevant information, notes, open questions or comments]

---

## Attachments

- Attachment 1: [Name]
- Attachment 2: [Name]
- Attachment N: [Name]

---

## Approval

| Role | Name | Signature | Date |
|------|------|-----------|------|
| Author | [Name] | _____ | [DD.MM.YYYY] |
| Reviewer | [Name] | _____ | [DD.MM.YYYY] |
| Head of department | [Name] | _____ | [DD.MM.YYYY] |
| Project manager | [Name] | _____ | [DD.MM.YYYY] |

---

## Legal Notice

[Legal disclaimer from config → `ba-pipeline-instructions.md` → *Legal and Branding*. Place the
configured copyright and confidentiality notice here, addressed to the configured client
organization.]

---

**[Vendor/Developer name, registered address, website from config → *Project Identity*]**

*Generated/modified by AI Kilo Code*
