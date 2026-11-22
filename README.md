# AI-Assisted Residential Contractor Permit Preparation

CEN4010 Final Project - Checkpoint 2. Author: Redwan Ahmed. Date: November 22, 2026.

## Run
Serve the repository directory with any static HTTP server. For example, run `python3 -m http.server 8000` and open http://localhost:8000.

Run automated checks with `node --test tests.mjs`.

## Implemented slice
Project intake, scope gate, synthetic conditional checklist, unresolved-input state, session-local file attachments, explicit named human review, readiness summary, downloadable JSON and local project-detail persistence. No build dependencies.

## Scope and limits
This is a deterministic first implementation toward the AI-assisted design. Rules are synthetic fixtures, not verified government requirements. The official forms link is a reference location, not evidence for the fixture rules. No connected AI model, extraction, document content analysis, source conflict/freshness detection, government submission or compliance decision. Only synthetic/public coursework inputs should be used. Document bytes and review events last for the current session; only project facts persist locally. Owner-private hosting is not a multi-user authorization implementation. Reviewer names are user-entered, not authenticated identities. The current repository records the Checkpoint 2 implementation. The included report was prepared before this repository was created; its no-GitHub statement describes that earlier status.

## Next increment
Validate a source register and conditional rules with official sources; add persistent audit and documents with authenticated roles; integrate bounded AI extraction with cited outputs; evaluate against labeled fixtures. Do not claim full requirements coverage or stakeholder validation from this prototype.


## Checkpoint 2 files

- `index.html`, `style.css`, `app.mjs`, `engine.mjs`: working prototype.
- `tests.mjs`: 11 automated logic tests.
- `CEN4010_Checkpoint2_Solution_Design_Report.pdf`: current draft report with implementation update and historical architecture baseline.

Run `npm test` (Node.js 18+), or run `node --test tests.mjs` directly. To open the application, run `python3 -m http.server 8000` in this directory, then open http://localhost:8000.

Hosted prototype: https://cen4010-permit-workspace-redwan.redwana192.chatgpt.site (owner-private; instructor access is not enabled). This GitHub repository is also private; an instructor needs repository access to view it.

AI assistance was used to generate the initial implementation, synthetic fixtures, tests and documentation. Initial checks were run by the assistant; student review and further end-to-end validation are pending.
