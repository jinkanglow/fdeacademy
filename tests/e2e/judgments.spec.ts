import { test, expect } from '@playwright/test'

test('reviewed judgments have static resources and bilingual evidence', async ({ page, request }) => {
  for (const path of ['manifest.json', 'schemas/judgment.schema.json', 'benchmarks/index.json']) {
    expect((await request.get('/agent/' + path)).ok()).toBe(true)
  }
  const index = await (await request.get('/agent/judgments/index.json')).json()
  const sources = await (await request.get('/agent/judgments/sources/index.json')).json()
  const catalog = await (await request.get('/agent/knowledge/catalog.json')).json()
  expect(sources.length).toBe(catalog.length)
  expect(index.length).toBeGreaterThan(0)
  for (const row of index) {
    const rule = await (await request.get(row.url)).json()
    expect(rule.review_status).toBe('reviewed')
    expect(rule.version).toBe(row.version)
    const evidence = await (await request.get('/agent/judgments/' + row.id + '/evidence.json')).json()
    expect(['reviewed', 'unqualified']).toContain(evidence.status)
    expect(evidence).not.toHaveProperty('logs')
  }
  for (const [locale, title, label] of [['en', 'Engineering judgments', 'Verification'], ['zh', '工程判断', '验证要求']]) {
    await page.goto('/' + locale + '/judgments')
    await expect(page.locator('html')).toHaveAttribute('lang', locale)
    await expect(page.locator('h1')).toHaveText(title)
    await expect(page.locator('article').filter({ hasText: label })).toHaveCount(index.length)
    const localized = sources.filter((row: {language:string})=>row.language===locale)
    await expect(page.locator('#sources li')).toHaveCount(localized.length)
    await page.locator('.filters select').selectOption('software-deployment')
    const articles = localized.filter((row: {area:string})=>row.area==='software-deployment')
    await expect(page.locator('#sources li:visible')).toHaveCount(articles.length)
    const example = articles[0]
    await page.locator('.filters input').fill(example.title)
    await page.locator('#sources li:visible a').filter({hasText:example.title}).first().click()
    await expect(page.locator('main h1')).toHaveText(example.title)
    await expect(page.locator('main section li')).toHaveCount(example.criteria)
    await expect(page.locator('main a[href="'+example.url+'"]')).toHaveCount(1)
  }
})
