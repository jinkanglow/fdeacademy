import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=(p)=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('base layout includes skip link, localized switch and canonical',()=>{const s=read('src/layouts/BaseLayout.astro');assert.match(s,/skip-link/);assert.match(s,/hreflang/);assert.match(s,/canonical/);});
test('reading page uses chapter sidebar and previous next navigation',()=>{const s=read('src/pages/[locale]/learn/[section]/[lesson].astro');assert.match(s,/ChapterSidebar/);assert.match(s,/LessonNavigation/);assert.match(s,/breadcrumbs/);});
test('learning visual components are static and semantic',()=>{const s=read('src/components/diagrams/ProcessFlow.astro');assert.match(s,/<figure/);assert.match(s,/<figcaption/);assert.match(s,/<ol/);});
test('mobile and reduced motion rules exist',()=>{const s=read('src/styles/global.css');assert.match(s,/@media\(max-width:760px\)/);assert.match(s,/prefers-reduced-motion/);});
