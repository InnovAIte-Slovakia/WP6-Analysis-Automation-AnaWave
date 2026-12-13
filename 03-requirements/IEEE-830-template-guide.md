# Markdown Software Requirements Specification (MSRS)

A modern, practical markdown **Software Requirements Specification (SRS)** template aligned with **IEEE 830** and **ISO/IEC/IEEE 29148:2011/2017**. It emphasizes verifiable requirements, traceability, quality attributes, and clear separation of "what" (requirements) from "how" (design)—leaving that to complementary artifacts such as Markdown Software Design Description (MSDD).

This SRS template **builds on formal standards**, with the non-functional requirement organization and language based on van Lamsweerde's Requirements Engineering taxonomy of non-functional requirements, and **incorporates modern software component requirements**—continuous delivery, observability, and AI/ML.

## Highlights

- **Standards-aligned:** IEEE 830, ISO/IEC/IEEE 29148
- **Comprehensive structure** with clear, testable requirement patterns
- Dedicated sections for Quality of Service, Compliance, and AI/ML
- **Built-in guidance, tips, and checklists** for each section
- **Traceability-ready** requirement ID schema and verification matrix
- Suitable for regulated and enterprise contexts

## Who Should Use This

- **Product managers and business analysts** defining scope and outcomes
- **Architects and engineers** designing solutions from stable requirements
- **QA and SRE teams** planning verification and SLAs/SLOs
- **Security, compliance, and data governance teams**

## Template Structure (Overview)

1. **Introduction:** Purpose, scope, glossary, references, and document conventions
2. **Product Overview:** Context, functions, constraints, users, assumptions, allocation
3. **Requirements:**
   - External Interfaces (UI, hardware, software)
   - Functional Requirements (externally observable behaviors)
   - Quality of Service (performance, security, reliability, availability, observability)
   - Compliance (regulatory/contractual obligations)
   - Design & Implementation constraints (installation, build/delivery, distribution, maintainability, reusability, portability, cost, deadlines, POCs, change management)
   - AI/ML (model specs, data management, guardrails, ethics, human-in-the-loop, lifecycle)
4. **Verification:** Methods, environments, artifacts, and traceability
5. **Appendixes:** Supporting, non-normative materials

## Overlaps Between Functional and Non-Functional Requirements

In practice, the line between functional and non-functional requirements is rarely clear-cut. Many requirements naturally span both domains. For example, a safety injection signal in a nuclear power system is both functional—it defines when the signal must activate—and non-functional, as it enforces a safety constraint. The same applies to features like call screening or firewall management, which provide specific functionality while also ensuring privacy and security. Categories often overlap; an availability requirement, for instance, contributes to both system reliability and security.

## Why Requirement Taxonomies Still Matter

Even with these overlaps, maintaining a taxonomy of requirements adds structure and clarity to the requirements engineering (RE) process. Categorization helps teams articulate not only what a system must do, but also how well and under what constraints it must operate. Functional requirements typically describe concrete system behaviors, while non-functional ones define qualities that cut across features—like usability, performance, or confidentiality. This distinction also supports systematic analysis: it makes it easier to spot missing requirements (e.g., is there any explainability requirement on X?), detect potential conflicts (e.g., between usability and security), and prioritize trade-offs during design and validation.

For developers, QA engineers, and architects, a requirements taxonomy acts as a mental model for navigating complexity. It provides a shared vocabulary for reasoning about behavior, quality, and constraints throughout the software lifecycle—guiding not just how systems are built, but how they are tested, evaluated, and evolved.

## Source

- **Original Template:** https://github.com/jam01/SRS-Template
- **License:** Creative Commons Zero v1.0 Universal (CC0 1.0)

---

*Generated/modified by AI Kilo Code 7.3.4-kilocode-gti, used model minimax-m2.5*