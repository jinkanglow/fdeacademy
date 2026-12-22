import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
test('Astro static output is configured',()=>{const c=fs.readFileSync('astro.config.mjs','utf8');assert.match(c,/output: 'static'/)});
test('both languages have an authored introductory lesson',()=>{for(const locale of ['en','zh'])assert.ok(fs.existsSync(`src/content/lessons/${locale}/introduction/what-is-fde.mdx`))});
test('no runtime backend or user account dependency',()=>{const p=JSON.parse(fs.readFileSync('package.json','utf8'));assert.equal(p.dependencies['express'],undefined);assert.equal(p.dependencies['firebase'],undefined)});
test('Cloudflare Pages build configuration exists',()=>assert.ok(fs.existsSync('wrangler.toml')));
