# Contributing

1. Open an issue describing the stakeholder problem, proposed change and supporting source.
2. Keep changes scoped to one jurisdiction and one permit type. Add source locators and revision details to every rule change.
3. Add expected-result and failure-path tests. Run `npm test` and `npm run evaluate`.
4. Preserve model abstention, uncertainty, human review and government authority boundaries.
5. Submit a pull request explaining what changed, why, and how it was verified. Do not commit secrets or private permit/customer data.

Model changes require a version increment, a recorded training set and an evaluation set that is not used to fit the model. Report mistakes and abstentions, not only accuracy.
