# Enterprise Architecture & Product Engineering Portfolio

A publication-safe portfolio of end-to-end enterprise product architecture and engineering work. These case studies describe product design, implementation, governance, and sustainment in generalized terms. They intentionally do not include proprietary source code, internal identifiers, credentials, protected datasets, or organization-specific operational details.

## Portfolio

### [Project Tracker](project-tracker/README.md)

An end-to-end portfolio and activity-management product connecting strategic capabilities to executable work. The case study covers semantic modeling, governed workflow actions, TypeScript services, operational applications, React interfaces, leadership reporting, archival, and continuity.

### [Enterprise Operational Workflow and Decision-Support Platform (MSS)](enterprise-workflow-platform/README.md)

A modular enterprise application suite connecting structured data processing, semantic business objects, governed create-and-edit actions, geospatial and temporal views, guided capability intake, reviewer decisions, a shared portal, and maintainer documentation.

## End-to-End Product Engineering

The work represented in these case studies spans the complete product lifecycle:

- **Product discovery:** stakeholder needs, operational problem framing, user roles, acceptance criteria, backlog shaping, and decision-oriented workflow design.
- **Data engineering:** curated datasets, transformation logic, stable identifiers, normalized types, timestamps, quality checks, and lineage-aware data contracts.
- **Semantic architecture:** Palantir Foundry Ontology object and link modeling, reusable business concepts, lifecycle states, relationships, and audit-oriented history.
- **Workflow engineering:** governed Actions, controlled create/update operations, validation, role-aware transitions, intake and review lifecycles, and traceable decisions.
- **Application development:** Foundry Workshop and low-code operational applications, shared portals, tables, maps, timelines, forms, reporting, and archives.
- **Frontend engineering:** React, TypeScript, reusable components, typed data access, responsive layouts, accessible labels, and resilient loading, empty, success, and failure states.
- **Server-side implementation:** TypeScript functions and services for validation, hierarchy assembly, metrics, deterministic summaries, and export-ready outputs.
- **Delivery and sustainment:** testing, branch-based change control, release readiness, rollback planning, maintainer guides, runbooks, and continuity documentation.

## Core Technology Stack

| Area | Technologies and patterns |
|---|---|
| Enterprise data platform | Palantir Foundry |
| Semantic layer | Foundry Ontology, object types, object sets, links, Actions |
| Data preparation | Pipeline Builder, transformation logic, curated datasets |
| Application layer | Workshop and low-code operational applications |
| Backend and functions | TypeScript, server-side functions, validation, document generation |
| Frontend | React, TypeScript, component libraries, modular styling |
| Operational UX | Tables, maps, timelines, forms, dashboards, modal detail views |
| Engineering practices | Typed contracts, testing, branching, versioned releases, rollback, documentation |

## Governance, Security, and Operational Trust

Governance is treated as a product capability and engineering constraint:

- **Least privilege:** separate read, comment, operate, review, and administrative responsibilities; expose actions only to authorized roles.
- **Controlled writes:** use governed actions, required parameters, validation, and explicit lifecycle transitions rather than direct source-data edits.
- **Data minimization:** present the context users need without exposing unnecessary internal identifiers or technical metadata.
- **Traceability:** retain source basis, ownership, decision rationale, timestamps, lifecycle history, and release context.
- **Security inheritance:** preserve platform markings, project roles, object permissions, and downstream controls.
- **Responsible automation:** distinguish deterministic facts from generated narrative and provide deterministic fallback behavior.
- **Release resilience:** document dependencies, test evidence, known-good versions, rollback checkpoints, and maintainer ownership.
- **Capability honesty:** distinguish operational features from informational pages, prototypes, mocked metrics, and future integrations.

## Publication and Confidentiality Note

This repository is an architecture and product case-study portfolio, not a source-code release. The TypeScript files in each `schemas/` directory are generalized illustrative examples created for publication. They are not claimed to be exact production schemas or extracts from the original systems. All case-study details are presented at a sanitized level and should be reviewed before public release to ensure they remain consistent with applicable disclosure and employment obligations.

## Repository Structure

```text
.
├── README.md
├── project-tracker/
│   ├── README.md
│   └── schemas/
│       ├── portfolio-model.ts
│       └── capability-intake.ts
└── enterprise-workflow-platform/
    ├── README.md
    └── schemas/
        ├── operational-activity.ts
        └── capability-request.ts
```
