# Browser validation - December 6, 2026

Observed against the final local preview, using synthetic data:

1. The complete example produced five document-category candidates; none was automatically associated.
2. Five explicit association confirmations produced five applicable items requiring review, plus two non-applicable assessed-value items.
3. A named synthetic test reviewer and review note were recorded on all five applicable items. The summary then showed internal preparation review complete, zero missing, zero unresolved and five reviewed.
4. JSON evidence and HTML review reports downloaded. Copies are `browser-export.json` and `browser-review.html`.
5. Re-importing the exported case reset all reviews. The summary returned to human action required with five items needing review.
6. The source-conflict example at exactly $5,000 displayed Conflict and disabled review on the Notice of Commencement item.
7. The missing-information example displayed missing documents and indeterminate assessed-value items.

Images: `normal-summary.jpg` and `conflict-summary.jpg`. These show synthetic course data, not a stakeholder demonstration. A first full-page screenshot request timed out; a bounded screenshot succeeded. Mobile viewport behavior has not been independently exercised. Text-file selection is implemented and unit guards are tested; the browser demonstration used loaded/pasted synthetic text rather than an OCR/PDF pipeline.
