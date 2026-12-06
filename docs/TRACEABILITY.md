# Baseline requirements to final prototype

IDs refer to the Assignment 2 baseline. Final scope narrows these to a licensed-contractor, single-family re-roof preparation workspace.

| ID | Requirement | Final evidence and scope |
| --- | --- | --- |
| FR-01 | Jurisdiction and permit-type gate | Implemented; five unsupported-scope tests |
| FR-02 | Registered source and revision | Implemented manually; S1/S2, retrieval date, source locators |
| FR-03 | Explicit project attributes | Implemented; missing/nonnumeric/negative inputs tested |
| FR-04 | Project-specific candidate checklist | Implemented for seven registered categories only |
| FR-05 | Per-line provenance | Implemented; source ID, revision and page/section locators |
| FR-06 | Conditional rules and deciding facts | Implemented for registered cost/value/stage rules |
| FR-07 | Preserve missing/unconfirmed facts | Implemented; indeterminate states and tests |
| FR-08 | Document register and candidate associations | Implemented for plain text; no PDF/OCR |
| FR-09 | Missing submission evidence | Implemented; associations never inferred as approval |
| FR-10 | Preserve both-source conflict | Implemented at observed $5,000 boundary; S1/S2 links shown |
| FR-11 | Distinguish deferred stage | Implemented for mitigation affidavit; explicit stage review |
| FR-12 | External producer/prerequisite | Partial: source context available; no dependency graph or agency task tracking |
| FR-13 | Candidate label until review | Implemented; model candidates cannot approve |
| FR-14 | Corrections with reason | Partial: association correction reason logged; no authenticated override of rules |
| FR-15 | Reviewer and time | Partial: mandatory self-declared name/time/note; no organizational authentication |
| FR-16 | Readiness summary | Implemented for bounded checklist; external dependencies limited as in FR-12 |
| FR-17 | Revision re-review | Implemented local bundle comparison; no remote source crawler |
| FR-18 | Non-exhaustive / authority disclosure | Implemented in UI and exported artifacts |
| FR-19 | No government transmission | Implemented by architecture: no submission endpoint/tool |
| FR-20 | No compliance/approval determination | Constrained interface and fixed outputs; no conversational request endpoint |
| FR-21 | Reconstruct review history | Partial: local events, original candidate and current state export; editable, not immutable |

## Nonfunctional evidence

NFR-01 provenance coverage: seven of seven candidate items have a registered locator. NFR-02 source currency: retrieval date plus a 30-day prototype policy; contractor target remains unvalidated. NFR-03 states are explicit. NFR-04 retained authority is enforced by review gates. NFR-05 no code/approval decision endpoint exists. NFR-06 uncertainty and NFR-07 conflict tests pass. NFR-08 only synthetic/public data used. NFR-09 authenticated multi-user isolation is outside the final local slice. NFR-10 local audit is partial. NFR-11 readability has browser inspection but no stakeholder usability study. NFR-12 measured in-memory timing is recorded, not an SLA. NFR-13 classification is evaluated on synthetic held-out examples, not production extraction. NFR-14 scope gates pass. NFR-15 local source revision invalidation passes; no automatic crawl.
