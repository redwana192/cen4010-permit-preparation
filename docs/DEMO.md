# Five-minute final demonstration

No slides are required or supplied. The PDF and executable repository are the primary portfolio artifacts.

## Normal path

1. Run `npm start`; open http://127.0.0.1:8000.
2. Select **Complete document set** and **Load example**. This creates a synthetic $12,000 single-family re-roof with assessed building value $200,000.
3. In **Documents & AI**, inspect each text and the model's proposed category. Confirm each of five associations. The AI cannot perform these confirmations itself.
4. Run the review pipeline. The checklist has five applicable evidence items; assessed-value items are not triggered.
5. Enter a demonstration reviewer name and a substantive review note. Record human review on each eligible item.
6. Open **Evidence & summary**. The result should say **Internal preparation review complete**. This phrase describes the bounded internal checks only.
7. Download JSON evidence and the HTML review report. Re-importing JSON must reset approvals.

## Exception paths

- Load **Missing information**: two documents are present, assessed value is unknown. Additional items remain missing or indeterminate.
- Load **Conflicting sources**: job cost is exactly $5,000. Confirm associations, then inspect the Notice of Commencement conflict. The source wording must not be silently reconciled or reviewed away.
- Enter another jurisdiction or lightweight-concrete work: the scope gate blocks the workflow.
- Enter a mismatching `Project address:` or `Job cost:` line in an associated text: the corresponding item becomes a document conflict.
- Review a normal case, then change its facts or evidence: reviews become invalid.

## Explain the AI in plain language

The program learns which words occur in each document class from labeled examples. It compares a new document's word counts with those patterns and proposes a category. This is a small statistical text classifier, not a generative language model. Its score is not a probability that a permit document is valid. Low evidence or ambiguous scores cause abstention. A person confirms associations and reviews the cited checklist before the summary can complete.
