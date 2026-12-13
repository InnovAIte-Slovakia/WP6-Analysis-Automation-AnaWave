# TOGAF 9.2 Requirements Catalog Template

## Overview

This template is based on the **TOGAF 9.2 Content Metamodel** for the Requirements Catalog artifact. It provides a structured approach to documenting and managing requirements throughout the TOGAF Architecture Development Method (ADM).

## Column Definitions

| # | Column Name | Description | Data Type | Required |
|---|-------------|-------------|-----------|----------|
| 1 | **REQ_ID** | Unique identifier for the requirement | Text (e.g., REQ-001) | Yes |
| 2 | **REQ_NAME** | Short, descriptive name of the requirement | Text | Yes |
| 3 | **DESCRIPTION** | Full description of what is required | Text | Yes |
| 4 | **CATEGORY** | High-level category | Picklist: Functional, Non-Functional | Yes |
| 5 | **SUB_CATEGORY** | Detailed category | Text (see categories below) | Yes |
| 6 | **PRIORITY** | Implementation priority | Picklist: Must Have, Should Have, Could Have, Won't Have | Yes |
| 7 | **SOURCE** | Origin of the requirement | Text (stakeholder, document, business driver) | Yes |
| 8 | **RATIONALE** | Business justification | Text | No |
| 9 | **OWNER** | Responsible person/team | Text | Yes |
| 10 | **STATUS** | Current status | Picklist: Draft, Approved, Implemented, Rejected | Yes |
| 11 | **VERSION** | Current version number | Text (e.g., 1.0) | Yes |
| 12 | **RELATED_ELEMENTS** | Linked architecture elements | Text (UC, BL, DB references) | No |
| 13 | **ACCEPTANCE_CRITERIA** | Success criteria for verification | Text | Yes |
| 14 | **RISK** | Risk level if not implemented | Picklist: Low, Medium, High, Critical | No |
| 15 | **VERIFICATION_METHOD** | How requirement will be tested | Text | No |
| 16 | **DEPENDENCIES** | Other requirements this depends on | Text | No |
| 17 | **CONFLICTS** | Conflicting requirements | Text | No |
| 18 | **NOTES** | Additional comments | Text | No |
| 19 | **CREATED_DATE** | Date requirement was created | Date | Yes |
| 20 | **MODIFIED_DATE** | Date of last modification | Date | Yes |
| 21 | **AUTHOR** | Person who created the requirement | Text | Yes |

## Category Values

### Functional Requirements (CATEGORY = "Functional")

| SUB_CATEGORY | Description |
|--------------|-------------|
| Business Process | Requirements for business process support |
| Data Management | Requirements for data storage, retrieval, and manipulation |
| User Interface | Requirements for UI/UX and screen functionality |
| Integration | Requirements for system integrations and APIs |
| Reporting | Requirements for reports and data output |
| Security/Authorization | Access control and authentication requirements |
| Audit | Logging and audit trail requirements |
| Workflow | Workflow and process automation requirements |
| Notification | Alert and notification requirements |

### Non-Functional Requirements (CATEGORY = "Non-Functional")

| SUB_CATEGORY | Description |
|--------------|-------------|
| Performance | Response time, throughput, capacity |
| Reliability | MTBF, fault tolerance, error recovery |
| Availability | Uptime, maintenance windows, recovery time |
| Security | Confidentiality, integrity, access control, encryption |
| Scalability | Ability to handle growth |
| Maintainability | Ease of modification and maintenance |
| Usability | User experience and accessibility |
| Portability | Support for different platforms/environments |
| Interoperability | Ability to work with other systems |
| Compliance | Regulatory and standard compliance |
| Data Integrity | Data accuracy and consistency |
| Operational | Operational requirements (backup, monitoring) |
| Environmental | Hardware, infrastructure requirements |

## Priority Scale (MoSCoW)

| Priority | Description |
|----------|-------------|
| **Must Have** | Critical requirement; must be satisfied for release |
| **Should Have** | Important requirement; should be satisfied if possible |
| **Could Have** | Desirable requirement; nice to have |
| **Won't Have** | Explicitly excluded from this release |

## Status Values

| Status | Description |
|--------|-------------|
| **Draft** | Initial requirement; under review |
| **Approved** | Accepted by stakeholders |
| **Implemented** | Completed and verified |
| **Rejected** | Not approved or removed |
| **Deferred** | Moved to future release |

## Risk Levels

| Level | Description |
|-------|-------------|
| **Low** | Minimal impact if not implemented |
| **Medium** | Moderate impact |
| **High** | Significant impact on project/system |
| **Critical** | Showstopper; must be addressed |

## Usage in TOGAF ADM

The Requirements Catalog is created/referenced in the following ADM phases:

| ADM Phase | Activity |
|-----------|----------|
| **Phase A: Architecture Vision** | Initial requirements gathering |
| **Phase B: Business Architecture** | Define business requirements |
| **Phase C: Information Systems** | Define data and application requirements |
| **Phase D: Technology Architecture** | Define technology requirements |
| **Phase E: Opportunities & Solutions** | Consolidate and prioritize requirements |
| **Phase F: Migration Planning** | Finalize requirements for implementation |
| **Phase G: Implementation Governance** | Verify requirements are implemented |

## Files in This Package

| File | Description |
|------|-------------|
| `TOGAF-9.2-requirements-catalog.csv` | Compact CSV template (5 example rows) |
| `TOGAF-9.2-requirements-catalog-full.csv` | Full CSV template with all columns (10 empty rows) |
| `TOGAF-9.2-requirements-catalog-guide.md` | This documentation file |

## Excel Setup Instructions

To create in Excel:

1. Open Excel and create a new workbook
2. Rename Sheet1 to "Requirements Catalog"
3. Copy column headers from CSV to first row
4. Apply data validation (Picklist) for: CATEGORY, PRIORITY, STATUS, RISK
5. Add conditional formatting for status (e.g., Approved = green, Rejected = red)
6. Add autofilter for easy filtering
7. Consider adding a "Summary" sheet with pivot tables

## Related Standards

- **IEEE 830** - Software Requirements Specification
- **ISO/IEC 29148:2011** - Systems and software engineering - Requirements engineering
- **TOGAF 9.2** - The Open Group Architecture Framework

---

*Generated/modified by AI Kilo Code 7.3.4-kilocode-gti, used model minimax-m2.5*
