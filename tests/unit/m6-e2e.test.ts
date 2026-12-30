import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const dist = join(process.cwd(), 'dist');
const hasDist = existsSync(dist);
const describeIfBuilt = hasDist ? describe : describe.skip;

function readDist(path: string): string {
  return readFileSync(join(dist, path), 'utf8');
}

describeIfBuilt('M6 build output', () => {
  it('dist directory exists', () => {
    expect(existsSync(dist)).toBe(true);
  });

  it('EN and ZH homepages exist', () => {
    expect(existsSync(join(dist, 'en/index.html'))).toBe(true);
    expect(existsSync(join(dist, 'zh/index.html'))).toBe(true);
  });

  it('root redirects to /en', () => {
    const html = readDist('index.html');
    expect(html).toContain('refresh');
    expect(html).toContain('/en');
  });
});

describeIfBuilt('bilingual qualification', () => {
  it('EN homepage has correct lang attribute', () => {
    const html = readDist('en/index.html');
    expect(html).toMatch(/lang="en"/);
  });

  it('ZH homepage has correct lang attribute', () => {
    const html = readDist('zh/index.html');
    expect(html).toMatch(/lang="zh"/);
  });

  it('EN homepage has hreflang tags for both locales', () => {
    const html = readDist('en/index.html');
    expect(html).toContain('hreflang="en"');
    expect(html).toContain('hreflang="zh"');
  });

  it('ZH homepage has hreflang tags for both locales', () => {
    const html = readDist('zh/index.html');
    expect(html).toContain('hreflang="en"');
    expect(html).toContain('hreflang="zh"');
  });

  it('language switcher links to other locale', () => {
    const enHtml = readDist('en/index.html');
    expect(enHtml).toContain('href="/zh"');
    const zhHtml = readDist('zh/index.html');
    expect(zhHtml).toContain('href="/en"');
  });

  it('EN nav links use /en/ prefix', () => {
    const html = readDist('en/index.html');
    expect(html).toContain('href="/en/learn"');
    expect(html).toContain('href="/en/tracks"');
    expect(html).toContain('href="/en/glossary"');
  });

  it('ZH nav links use /zh/ prefix', () => {
    const html = readDist('zh/index.html');
    expect(html).toContain('href="/zh/learn"');
    expect(html).toContain('href="/zh/tracks"');
    expect(html).toContain('href="/zh/glossary"');
  });
});

describeIfBuilt('SEO', () => {
  it('pages have canonical URLs', () => {
    const html = readDist('en/index.html');
    expect(html).toContain('rel="canonical"');
    expect(html).toContain('href="https://fdeacademy.com/en"');
  });

  it('pages have Open Graph tags', () => {
    const html = readDist('en/index.html');
    expect(html).toContain('og:title');
    expect(html).toContain('og:description');
    expect(html).toContain('og:url');
  });

  it('sitemap index exists', () => {
    expect(existsSync(join(dist, 'sitemap-index.xml'))).toBe(true);
  });

  it('robots.txt references sitemap', () => {
    const txt = readDist('robots.txt');
    expect(txt).toContain('Sitemap:');
    expect(txt).toContain('sitemap-index.xml');
  });
});

describeIfBuilt('accessibility', () => {
  it('pages have skip-to-content link', () => {
    const html = readDist('en/index.html');
    expect(html).toContain('#main-content');
  });

  it('pages have main content landmark', () => {
    const html = readDist('en/index.html');
    expect(html).toContain('id="main-content"');
  });

  it('nav has ARIA label', () => {
    const html = readDist('en/index.html');
    expect(html).toMatch(/aria-label="Main navigation"/);
  });

  it('search dialog has ARIA attributes', () => {
    const html = readDist('en/index.html');
    expect(html).toContain('role="dialog"');
    expect(html).toContain('aria-modal="true"');
  });
});

describeIfBuilt('security', () => {
  it('security headers file exists', () => {
    expect(existsSync(join(dist, '_headers'))).toBe(true);
  });

  it('CSP header is present', () => {
    const headers = readDist('_headers');
    expect(headers).toContain('Content-Security-Policy');
  });

  it('X-Frame-Options is DENY', () => {
    const headers = readDist('_headers');
    expect(headers).toContain('X-Frame-Options: DENY');
  });

  it('CSP allows Mermaid CDN', () => {
    const headers = readDist('_headers');
    expect(headers).toContain('cdn.jsdelivr.net');
  });
});

describeIfBuilt('track articles', () => {
  it('EN track articles exist at /en/tracks/', () => {
    expect(existsSync(join(dist, 'en/tracks/business/domain-modeling/index.html'))).toBe(true);
  });

  it('ZH track articles exist at /zh/tracks/', () => {
    expect(existsSync(join(dist, 'zh/tracks/business/domain-modeling/index.html'))).toBe(true);
  });

  it('track article has hreflang', () => {
    const html = readDist('en/tracks/business/domain-modeling/index.html');
    expect(html).toContain('hreflang="en"');
    expect(html).toContain('hreflang="zh"');
  });
});

describeIfBuilt('pagefind', () => {
  it('pagefind index directory exists', () => {
    expect(existsSync(join(dist, 'pagefind'))).toBe(true);
  });

  it('pages have pagefind locale filter', () => {
    const enHtml = readDist('en/index.html');
    expect(enHtml).toContain('data-pagefind-filter="locale[content]" content="en"');
    const zhHtml = readDist('zh/index.html');
    expect(zhHtml).toContain('data-pagefind-filter="locale[content]" content="zh"');
  });
});
