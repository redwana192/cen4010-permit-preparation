# AI-Assisted Residential Contractor Permit Preparation

**CEN4010 Final Project · Redwan Ahmed · December 6, 2026**

A source-aware workbench for a licensed contractor's single-family re-roof preparation in **Fort Lauderdale, Florida**. It classifies document text locally, builds a conditional checklist from a registered source snapshot, preserves uncertainty and requires recorded human review.

- [Final Solution Design Report](docs/CEN4010_Final_Solution_Design_Report.pdf)
- [Live prototype](https://cen4010-permit-workspace-redwan.redwana192.chatgpt.site) (public; no sign-in required)
- [Repository](https://github.com/redwana192/cen4010-permit-preparation)
- [Five-minute demonstration](docs/DEMO.md)
- [Validation evidence](evidence/model-evaluation.json)

## Start in one minute

Prerequisite: **Node.js 20 or newer**. No API key, account, npm dependencies or database installation is required.

```sh
git clone https://github.com/redwana192/cen4010-permit-preparation.git
cd cen4010-permit-preparation
npm test
npm start
```

Open **http://127.0.0.1:8000**. Choose **Load example**, confirm each document's proposed category, run the review pipeline, and record a reviewer name and review note for each applicable item. The final summary will say **Internal preparation review complete** when the bounded checks and reviews are satisfied. It never grants a permit.

`PORT=8001 npm start` changes the port on macOS/Linux. In PowerShell: `$env:PORT=8001; npm start`. A Python alternative is `python -m http.server 8000 --bind 127.0.0.1` (Windows) or `python3 -m http.server 8000 --bind 127.0.0.1` (macOS/Linux).

## What is implemented

- Intake and explicit scope gate; incomplete facts remain unresolved.
- Seven source-linked document categories; conditional cost, assessed-value and deferred-stage rules.
- Local **multinomial Naive Bayes** classifier trained on 28 synthetic examples. Suggestions require confirmation or correction.
- Five bounded agent-oriented stages: intake, source retrieval, classification, gap/conflict evaluation, review gate.
- Source disagreement at the exact $5,000 boundary and explicit document/intake contradictions remain conflicts.
- Review invalidation after input, evidence or source revision changes. Named reviewer, reason and timestamp.
- Browser-local persistence, JSON project/evidence export, import with all approvals reset, and an HTML review report.
- Metadata retrieval over the registered sources and an explicit freshness policy.

## Architecture

```mermaid
flowchart TD
 A[Project facts and document text] --> B[Intake and scope gate]
 B --> C[Source register and retrieval]
 C --> D[Local AI document classifier]
 D --> E[Conditional rules and gap checks]
 E --> F[Human review workbench]
 F --> G[Preparation summary and evidence export]
 F -->|Correction| A
 C --> H[Revision and freshness controls]
 H --> F
```

The course's **Document Intelligence** architecture supplies the main pattern; **Case and Workflow Intelligence** supplies review gates and a case record. This is a bounded workflow, not a freely autonomous agent. The local statistical classifier replaces a proposed remote generative extraction service for this prototype. Requirements and summary text are controlled templates; the model cannot invent a requirement, call tools, approve an item or submit to government.

See [architecture and decisions](docs/ARCHITECTURE.md) and [requirement traceability](docs/TRACEABILITY.md).

## Run, test and evaluate

```sh
npm test       # 49 automated tests, including normal and exception paths
npm run evaluate  # rebuild synthetic model evaluation and three workflow evidence files
npm start      # localhost-only web server
```

The recorded evaluation classified **21/21 held-out synthetic examples** correctly. This is a small lexical test set authored alongside the training corpus; it is **not evidence of production accuracy**, calibrated confidence or independent stakeholder validation. The full scores, confusion matrix, machine version and measured timings are in `evidence/model-evaluation.json`. Test results are in `evidence/test-results.txt`.

## Data, privacy and configuration

Use **synthetic or public coursework data only**. Text stays in browser local storage; the application has no remote model call, analytics or server database. Exported JSON contains the project and document text: keep exports within an authorized audience. **Clear local data** removes the stored project. On import or reload, reviews reset and require a fresh human review.

Upload accepts `.txt` files up to 1 MB and at most 100,000 characters; the case permits at most 100 documents. PDF/OCR extraction is deliberately outside this implementation; paste already-extracted text for the demonstration. The local server binds to loopback and permits GET/HEAD only. No secrets or credentials belong in this repository.

The registry **`sources/register.mjs`** records the observed source revision, retrieval date, locators and the configurable 30-day freshness policy. This interval is an engineering choice, not an agreed service level. A maintainer must inspect official sources and issue a new bundle; there is no live change crawler. See [source provenance](sources/README.md).

## Known limits

- Single-user coursework workbench; names are self-declared, not authenticated identities. Local logs are editable, not an immutable audit system.
- Narrow snapshot of a non-exhaustive City checklist; no legal or code-compliance determination, signature validation, approval prediction or automatic submission.
- Classifier detects lexical document category, not authenticity, correctness or completeness of document contents. It abstains on low evidence or ambiguous scores; confirmation is always required.
- No real contractor records, formal interview or measured commercial impact. Original motivation came from exposure to contractor permitting work; formal discovery remains outstanding.
- No OCR, multi-user roles, encrypted backend, external agent tool execution or remote LLM. These are outside the selected final slice.

## Repository guide

| Path | Purpose |
| --- | --- |
| `index.html`, `style.css`, `app.mjs` | Accessible responsive workbench |
| `engine.mjs`, `model.mjs` | Controlled workflow and trained text classifier |
| `data/training.mjs` | Training and separate held-out synthetic texts |
| `sources/` | Versioned government source register and downloaded checklist |
| `samples/` | Reproducible normal, missing-data and conflict cases |
| `tests.mjs`, `evaluate.mjs` | Logic tests, model metrics and workflow evidence |
| `docs/` | Report, demonstration, traceability, design decisions and AI assistance |
| `evidence/` | Test outputs, model metrics and observed workflow states |

The older root-level Checkpoint 2 report is historical. The **final report linked at the top** supersedes its status statements.

## Contributing and license

[MIT License](LICENSE). See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md). Do not contribute private permit records or secrets. AI assistance and verification work are recorded in [docs/AI_ASSISTANCE.md](docs/AI_ASSISTANCE.md).

Instructor feedback is addressed in [docs/FEEDBACK_RESPONSE.md](docs/FEEDBACK_RESPONSE.md); the revised report and [architecture diagram](docs/ARCHITECTURE.md#canonical-component-diagram-and-mapping) explicitly map the final implementation to the course Document Intelligence model and record its bounded adaptations.
