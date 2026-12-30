# Agent knowledge integration and first-run qualification

Tested 29 December 2026 on the working tree based on e98dfed. The HTTP and agent reports record the built catalog hash. The static site was served on loopback. Codex CLI 0.180.0-alpha.5.1 ran in a disposable Git repository with workspace-write permissions. Python 3.14.2 ran the independent evaluator.

## Reproduction

From the Academy checkout, use Node, npm, Python 3.10+, Git, Chromium for Playwright and a signed-in Codex CLI. The CLI needs model access and permission to read the loopback site and write to the disposable repository.

```sh
npm ci
npm run build
npm test
node scripts/verify-knowledge.mjs
node scripts/verify-agent-ui.mjs
python benchmarks/dx.py
python benchmarks/dx.py --agent
```

The last command invokes a real agent and may consume account usage. The scripts write reports under benchmarks/reports. The agent run creates a fresh fixture each time. The original challenge and evaluator remain available for reproduction.

## Results

| Task | Evidence |
| --- | --- |
| Read a lesson | The HTTP harness retrieved 816 HTML pages and Markdown counterparts, matched hashes and verified 11 reviewed judgments. The final 1,658 requests took 14.2 seconds. |
| Discover knowledge | Codex fetched the catalog at 14.0 seconds, the English payment lesson at 29.0 seconds and its judgment at 37.6 seconds. All returned HTTP 200. |
| Implement and verify | The baseline failed five of ten tests. Codex changed only service.py. The independent evaluator passed all ten tests. Total elapsed time was 89.2 seconds. |
| Website regression | Astro built 902 pages and Pagefind completed. Vitest passed 52 tests with one skipped. |

The shared output lost a generated chunk during a later rebuild. The final isolated build passed the HTTP, catalog and bilingual mobile clipboard checks. Its catalog hash matched the Codex run. To repeat the isolated checks in PowerShell, run these commands before the three verification scripts and the HTTP harness.

```powershell
node node_modules/astro/astro.js build --outDir .dx-dist
node_modules/.bin/pagefind.cmd --site .dx-dist
$env:FDE_DX_OUTPUT = '.dx-dist'
```

The [HTTP report](../../benchmarks/reports/dx-http.json) and [agent report](../../benchmarks/reports/dx-agent.json) include timings, source requests, the generated change and evaluator output.

## Friction and corrections

The [first attempt](../../benchmarks/reports/dx-agent-first.json) passed the smoke check but invoked the gateway three times under concurrent retries. The gateway deduplicated the debit, while the evaluator required a single invocation. The walkthrough now explicitly requires one gateway call. Two fresh agent runs passed the independent evaluator after that clarification. The successful change serializes the final check and gateway call with a SQLite write transaction. This can block unrelated payments while the gateway is slow.

Some Markdown included component imports and a JSX wrapper. The exporter now removes those artifacts and the HTTP harness checks for recurrence. The browser test checks the copied prompt, setup commands, fallback when clipboard access is unavailable and mobile layout in both languages.

## Human qualification

Zero participants. Activation and completion rates, time to first success, setup failures and observed friction require participant sessions. Recruit three to five unfamiliar developers, including a second agent where available. Give them the guide, a disposable payment fixture and the task. Record elapsed times for reading, discovery and independently verified repair, assistance required and failure categories. Repeat affected tasks after corrections.

Live deployment and other coding agents remain unverified. Loopback timings describe automation only.
