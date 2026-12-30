# GitHub Tool Finder

The static pages at /en/discover and /zh/discover call a same-origin Worker. The six enterprise candidates in src/data/agentCandidates.ts are preliminary editorial assessments. Review exported JSON against the repository, target SDK version, license, dependencies, maintenance history and integration tests. Add approved bilingual entries manually to src/data/tools.ts and run the toolkit tests.

## API

GET /api/github/search?q=browser%20testing&type=tools&language=TypeScript&sort=relevance&page=1

- q accepts up to 180 characters. English and Chinese intent rules expand common tasks into up to three phrases.
- type accepts all, skills, tools, frameworks or ui. These are search hints. GitHub does not provide a definitive resource type.
- language is optional. sort accepts relevance or updated. page accepts 1 through 5.
- Each phrase retrieves up to five repositories per page. The Worker excludes archived and disabled projects, deduplicates by repository name and checks README availability and the latest release. Ranking applies within each page.
- The JSON response contains q, phrases, page, more, verified and results. Each result includes GitHub metadata, matched terms, risk indicators, points and score. Null means unavailable.
- Error responses contain error.code. Invalid input returns 400, throttling returns 429 with Retry-After, upstream errors return 502 and timeouts return 504.
- The Worker limits requests to ten per IP per minute per Cloudflare location. Successful results cache for five minutes. Each uncached search may require up to 33 GitHub requests.

## Deployment

Deploy the static Pages site as usual. In worker/wrangler.toml configure a route for the actual proxied Pages custom domain. For fdeacademy.com use the following block before the rate-limit binding.

```toml
routes = [{ pattern = "fdeacademy.com/api/github/search*", zone_name = "fdeacademy.com" }]
```

Authenticate Wrangler in the target account. From worker/ run npx wrangler deploy and npx wrangler secret put GITHUB_TOKEN. Use a dedicated credential with public repository access only. Confirm the route returns JSON for a test query and that both language pages can search. For local Worker testing run npx wrangler dev from worker/ and call its local API directly. The static preview alone has no API route.

## Verification

Run npx vitest run tests/unit/discovery.test.ts tests/unit/tools.test.ts. Set GITHUB_LIVE=1 to enable tests/unit/discovery-live.test.ts. After building, run npx playwright test tests/e2e/discovery.spec.ts. The browser tests mock the Worker.

On 28 December 2026, seven unit tests, the live public GitHub query and both desktop and mobile Chromium profiles passed. The browser checks covered both locales, comparison limits, export, untrusted descriptions, horizontal overflow and axe WCAG A/AA checks. Astro generated 894 pages. Pagefind postbuild exited with status 1. The Worker has not been deployed.
