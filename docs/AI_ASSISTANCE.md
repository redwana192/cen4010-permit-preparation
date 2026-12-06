# AI assistance and verification record

## Material assistance

An AI coding assistant helped read the final instructions and linked canonical architecture/grading guides; proposed implementation slices; wrote and revised code, tests, synthetic model fixtures, documentation and report; diagnosed defects; executed validation; and inspected browser behavior. Redwan supplied the original project choice and scope and authorized the final completion and public course repository.

## Changes and rejected candidates

- Replaced the Checkpoint 2 synthetic-only checklist with a manually registered snapshot of the official Fort Lauderdale roofing checklist and permitting FAQ.
- Replaced the no-model baseline with a local Naive Bayes document classifier. A remote LLM was not necessary for this bounded classification task and would add credentials/data-transmission dependencies.
- Detected and corrected a UI comparison defect: comparing serialized objects in different key orders could clear reviews on navigation. The final UI compares field values.
- Tightened candidate corrections to require a reason, rather than silently accepting a category change.
- Rejected automatic resolution of the $5,000 source discrepancy. The final pipeline preserves both sources.
- Used bounded screenshot capture after a full-page capture timeout; retained only synthetic-workspace evidence.

## Observed validation

49 automated tests passed. A 21-document held-out synthetic classifier set returned 21 correct labels. Browser checks exercised sample loading, confirmations, five reviews, completion, JSON/HTML download, import with review reset, missing information and a disabled review action on a source conflict. Test/evaluation evidence is stored in the repository.

## Human review still required

The assistant's execution does not establish that the student personally reviewed every code path or report statement. Before submitting, Redwan should read the report, run the documented normal/exception demonstration, inspect the source boundary and classification explanation, and confirm that the account of stakeholder discovery is accurate. No formal interview, stakeholder endorsement, real-world performance or student-performed validation is invented.

## Final instructor-feedback revision

After receiving both original assignment reports and the professor's feedback, the assistant compared the baseline with the implementation, replaced the generic report diagram with the course Document Intelligence component model, added an explicit component-to-code mapping and correction flow, and documented why local classification and deterministic composition substitute for canonical GenAI services. The assistant recorded the narrowed authentication/audit scope rather than claiming all planned features were implemented. No runtime behavior changed during this documentation revision.
