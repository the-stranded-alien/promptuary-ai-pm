# What will age

Everything here was right on **29 December 2026**. Check it every quarter (next: March 2027), and before a video is recorded. Change `checked` in `content/course.json` only after really checking.

| What | Where | Source |
|---|---|---|
| Prices of Claude Sonnet 5.6 (2.00 in, 10.00 out, stored 0.10, storing 2.50), Haiku 5.5 (0.10, 0.50), Opus 5.6 (4.00, 20.00 dollars per million tokens) | `where-money-goes`, `cost-per-completed-task`, `choose-a-model`, `before-a-bigger-model`, `trade-off-memo`, `capstone-samples`; `site/chart-list.js`; `cost-per-task.xlsx`, `three-models.xlsx` | platform.claude.com, Pricing |
| Haiku 5.5 has this price for prompts up to 100,000 tokens | the same | the same page |
| Names of the models: is there a newer one in each size? | the same | the same page |
| Stored context is kept for 5 minutes by default | `where-money-goes` | platform.claude.com, Prompt caching |
| Batches cost half, most are done within an hour, requests expire after 24 hours | `before-a-bigger-model` | platform.claude.com, Batch processing |
| India: main duties of the data protection rules from 14 May 2027 | `legal-questions-early` | annexure of the Government of Delhi |
| EU: say that it is AI since 2 August 2026; high-risk systems from 2 December 2027; AI in regulated products from 2 August 2028 | `legal-questions-early` | fpf.org, artificialintelligenceact.eu. Must agree with `regulation` and `privacy` in the AI course |
| Advice of Husain and Shankar: 100 or more outputs, "generally no" to tests first, 100 or more labels for a judge, dashboards rarely helpful | `two-sources-of-cases`, `design-30-cases`, `pass-fail-rubrics`, `trust-the-judge`, `launch-dashboard`, `learning-after-launch` | hamel.dev, a page that is still being changed |
| Anthropic: 20 to 50 tasks are a great start | `design-30-cases` | anthropic.com, Demystifying evals |
| OWASP names and numbers (LLM01, LLM06, LLM09 of 2025) | module 2, `refund-case` | genai.owasp.org |
| Links to twelve lessons of the AI course | all modules | `npm run links` |
| Dates in the invented case (January to March 2027) will look old from mid-2027 | `value-hypothesis`, `ai-feature-brief`, `score-to-launch-criterion`, `trade-off-memo`, `go-no-go`, `capstone-samples` | our own choice |

No lesson names a menu or a plan limit of a product, on purpose. Formulas and tabs in the practice files are checked by `npm run files` and `npm test`.
