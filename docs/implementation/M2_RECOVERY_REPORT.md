# M2 Recovery and Regression Report — 2026-12-22

## Scope
Continuation of M1/M2 verification before starting M3. No claims of a successful production build.

## Changes
- Corrected previous/next lesson URLs. The content ID includes a locale segment; the prior implementation added the locale twice.
- Removed the inconsistency where demonstration lessons were present on chapter pages but excluded from lesson sequence navigation.
- Clearly labeled demonstration lessons on both chapter listings and lesson detail pages, without claiming editorial review.
- Added three targeted regression tests.

## Executed verification
- `npm run validate:content`: PASS — 2 demonstration lessons.
- `npm test`: PASS — 11/11 Node tests.
- ZIP integrity: checked on packaging.

## Blocked verification
- `npm install`: timed out in this execution environment (npm registry connectivity).
- `npm run check`: not executed because Astro dependencies are unavailable.
- `npm run build`: not executed because Astro dependencies are unavailable.
- `npm run preview` and real-browser responsive/accessibility checks: not executed.

## Required release gate
On a machine with npm registry access, run:

```bash
npm ci  # if a package-lock.json is present; otherwise npm install
npm run validate:content
npm test
npm run check
npm run build
npm run preview
```

Manually verify `/en/`, `/zh/`, both sample lessons, the language switch, and narrow-screen navigation. Do not mark M2 complete or begin M3 until these checks pass.
