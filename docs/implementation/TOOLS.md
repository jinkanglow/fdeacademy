# FDE Toolkit

Edit the bilingual entries in src/data/tools.ts. Each copy pair uses English then Chinese. Verify the GitHub repository and both lesson paths before updating the review date. The directory builds at /en/tools and /zh/tools with /tools redirecting to English.

Run npm run build, npx vitest run tests/unit/tools.test.ts and npx playwright test tests/e2e/tools.spec.ts.

## Daily GitHub picks

Run node scripts/refresh-tools.mjs with Node 24 or later. The daily workflow runs at 01:17 UTC on the default branch and writes the snapshot only after every category succeeds. It requires Actions write access and a Pages deployment triggered by the resulting commit. GitHub Actions workflows triggered by push need a separate deployment trigger because GITHUB_TOKEN pushes do not trigger other workflows.

Each category samples up to 100 repositories by stars under its primary GitHub topic. Projects must have a description, at least 100 stars and a push within 90 days. The score gives up to 50 points for topic fit, 25 for push recency, 10 for license clarity and 15 for stars. The daily feed targets 30 unique projects from each of ten categories, filling any shortfall from other categories. A failed refresh preserves the last complete snapshot. The library contains 300 guides and excludes its repositories from the 300 daily picks. Both views display 30 cards at a time and search all records.
