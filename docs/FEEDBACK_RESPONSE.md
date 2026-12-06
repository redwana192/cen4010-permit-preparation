# Response to instructor feedback

The student supplied the feedback below on December 6, 2026. It is feedback on the earlier proposals, not instructor approval of this final implementation.

## Assignment 1: “focus on ‘curb your AI’”

The final model is a local document-category classifier with abstention. It proposes a category; it cannot establish requirements or confirm its own evidence. Checklist obligations come from manually registered official sources and deterministic conditions. The human explicitly confirms or corrects each document association, supplies a reason for corrections, and records a name and note for item review. Conflicts and unknown deciding facts cannot be approved away. Changes to facts, evidence or source versions invalidate reviews. No government submission, legal conclusion, approval prediction or external execution tool exists.

Evidence: `model.mjs`, `engine.mjs`, `app.mjs`, the 49-test suite and recorded normal/conflict browser paths. Model scores are not calibrated reliability. Review identity is self-declared, so this is a controlled local demonstration rather than an organizational authorization system.

## Assignment 2: architecture not aligned with standard course models

The final report's opening diagram now explicitly maps to **(1) Document Intelligence Agentic AI Pipeline** in the course Guide to Canonical Architectures. The canonical responsibilities are retained as logical modules: ingestion, document store, extraction/classification, knowledge/fact store, human review workbench, report/work-product service, authorized human decision maker. Validation/policy controls and the correction path are visible. The diagram and mapping describe implemented boundaries instead of merely renaming a generic sequence as agents.

Deliberate adaptations are explicit: browser intake replaces API/CLI intake; a trained local classifier replaces GenAI extraction; deterministic report/export replaces GenAI composition; browser case state replaces cloud stores. No runtime generative model is claimed. Components are logical responsibilities in one browser app, not independent network services.

**(6) Case and Workflow Intelligence** is a secondary, partial pattern: intake, state, fixed orchestration, human workbench and local outcome/event records. Queues, deadlines/SLA monitors, shared ownership and GenAI task planning are outside the final slice.

Reference: https://docs.google.com/document/d/1YPvpd1zmoCBtUJF3rHOzhIo6IFO-DXEguBZGuORa8NY

## Continuity and scope decisions

The supplied Assignment 1 and Assignment 2 reports retain the same project, primary user, Fort Lauderdale single-family re-roof scope, observed FHIA/Paletz motivation and FR-01–FR-21 / NFR-01–NFR-15 baseline. No interview or business-impact measurement is invented.

The final local implementation narrows the Assignment 2 plan: no authenticated roles (NFR-09; FR-14/15 partial), no tamper-proof append-only audit (NFR-10; FR-21 partial), no PDF/OCR or semantic requirement extraction, no automated source crawler, no remote GenAI drafting. Source freshness uses an engineering interval, not a contractor-approved SLA. Synthetic classifier evidence is not a production extraction benchmark. These are disclosed scope changes, not passed baseline acceptance claims. See TRACEABILITY.md.

The student must review the report, understand these adaptations and demonstrate normal and exception paths before submission. This response records assistant-assisted changes; it does not claim instructor acceptance or student-performed validation.
