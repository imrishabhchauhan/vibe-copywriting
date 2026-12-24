# Evals

Small public cases for `claude plugin eval`. Each one runs with and without the skill and shows the difference.

```bash
claude plugin eval . --runs 3 --no-publish --judge-model claude-sonnet-5-6
```

They cost usage of your own account. A case belongs here when a strong model without the skill gets it wrong at least once, or when it shows that the skill stays out of work that is not its own.

Result on 24 December 2026, Claude Opus 5.6, three runs each:

| Case                                        | With the skill | Without        |
| ------------------------------------------- | -------------- | -------------- |
| A button label that fits the limit of today | 3 of 3         | 0 of 3         |
| A post without invented reasons or feelings | 3 of 3         | 0 of 3         |
| A proposal that starts with the reader      | 3 of 3         | 2 of 3         |
| A layout request: the skill stays out       | 3 of 3         | does not apply |
