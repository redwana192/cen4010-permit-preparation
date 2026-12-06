# Architecture and decisions

## Context and canonical alignment

A contractor permit coordinator prepares an evidence package before authorized personnel submit through LauderBuild. The prototype stops at an internal preparation summary. Government review, permits and code decisions remain external.

The primary course pattern is **Document Intelligence**: ingest text, register evidence, propose a category, associate evidence, review, and compose a source-aware output. The secondary pattern is **Case and Workflow Intelligence**: maintain the case, apply rules and route unresolved work to a person. This implementation uses a local statistical model in place of the canonical example's GenAI extraction service. It does not claim to implement a generative model or free-running agents.

## Responsibilities

| Component | Responsibility | Authority boundary |
| --- | --- | --- |
| `app.mjs` | Form state, document ingestion, rendering, import/export | No remote model or government calls |
| `model.mjs` | Learn token likelihoods; propose document category or abstain | Cannot confirm association or review |
| `engine.mjs` | Scope, conditions, provenance, conflicts, review gate | Cannot issue permit or decide code compliance |
| `sources/register.mjs` | Explicit revision, locators, observed source rules | Manually curated snapshot; non-exhaustive |
| Browser local storage | Retain local case data | Unencrypted, single-user, not immutable |
| `server.mjs` | Serve static project locally | Loopback, GET/HEAD only; no mutation API |

## Data and transitions

A Project stores scope and deciding facts. A Document stores an ID, name, plain text, model candidate and human-confirmed category. A Requirement stores category, condition and source locator. A Review stores self-declared reviewer, reason, timestamp and a fingerprint of project/evidence/source state. An Event records an observed operation. The fingerprint is exact serialized state comparison, not a cryptographic signature.

Candidate evidence becomes associated only after an explicit confirmation. A correction away from the model proposal requires a reason. Applicable items move from Missing to Needs review to Reviewed. Unknown facts produce Indeterminate; contradictory facts/sources produce Conflict. A permitted later delivery stage is Deferred / needs review, then Deferred / reviewed. No conflict can be reviewed away. Changed state invalidates the corresponding review fingerprint; normal UI edits clear all reviews conservatively.

## Decision record

- **ADR-01: Local classifier instead of remote LLM.** Keeps the bounded AI behavior runnable without keys or document transmission. Tradeoff: lexical classification only, no general semantic extraction/OCR or generated requirement text.
- **ADR-02: Curated source bundle instead of autonomous crawling.** Makes each requirement traceable and testable. Tradeoff: a maintainer must verify sources and version updates.
- **ADR-03: Single-user browser workbench instead of a cloud case database.** Reliable local setup and minimal data exposure. Tradeoff: no authenticated roles, tamper-proof audit or shared review.
- **ADR-04: Preserve source disagreement.** At exactly $5,000 the two observed source expressions differ. Escalation is preferable to inventing a legal interpretation.
- **ADR-05: Conservative import and reload.** Imported reviews are reset. Evidence may be restored, but the current operator must review it again.

## Failure containment

Wrong scope blocks generation; unknown cost/value stays indeterminate; stale or changed source snapshots block review completion; missing associations stay missing; an ambiguous model may abstain; explicit document/intake fact mismatches become conflicts; oversized/malformed imports fail; model-like instructions in text are inert data. No network execution tool exists in the pipeline.

## Canonical component diagram and mapping

Reference: [course Guide to Canonical Architectures, pattern (1)](https://docs.google.com/document/d/1YPvpd1zmoCBtUJF3rHOzhIo6IFO-DXEguBZGuORa8NY).

```mermaid
flowchart TD
  I["Document ingestion: browser text / import"] --> D["Document store: texts and metadata"]
  D --> X["AI extraction adaptation: local classifier"]
  C["Operating context: scope and source revisions"] --> X
  X --> F["Knowledge / fact store: candidates and associations"]
  F --> V["Validation: provenance, rules, gaps and conflicts"]
  V --> H["Human review workbench"]
  H -->|Corrections| F
  H --> R["Report service adaptation: HTML and JSON"]
  R --> A["Authorized human: final acceptance / external action"]
```

| Canonical element | Concrete responsibility / adaptation |
| --- | --- |
| API / CLI Ingestion | Browser file/text ingestion and JSON import (`app.mjs`) |
| Document Store | Document IDs, text and metadata in browser case state and localStorage |
| GenAI Extraction Service | Local Naive Bayes classification (`model.mjs`); no generative extraction |
| Knowledge / Fact Store | Project facts, source references, model candidates and confirmed associations in separate state fields |
| Human Review Workbench | Confirmation, corrections with reasons, review and invalidation (`app.mjs`, `engine.mjs`) |
| GenAI Report Service | Deterministic summary and HTML/JSON export; unresolved states stay visible |
| Authorized Reviewer / Decision Maker | Human final acceptance; local names are self-declared, not organizational authentication |

The Case and Workflow pattern is secondary and partial: no queue, deadline/SLA monitor, shared ownership or GenAI next-step planner is implemented. Components above are logical modules, not separately deployed services. See [instructor feedback response](FEEDBACK_RESPONSE.md) for the architecture correction and baseline scope changes.
