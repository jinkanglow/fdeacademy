import { expect, test } from '@playwright/test'

test('qualification evidence and decision schema are publicly readable', async ({ page, request }) => {
  for (const path of ['qualification/index', 'qualification/m8.7', 'qualification/m8.8',
    'qualification/repositories', 'decisions/index', 'decisions/policies', 'evidence/schema']) {
    const response = await request.get('/agent/' + path + '.json')
    expect(response.ok()).toBeTruthy()
    const body = await response.json()
    expect(JSON.stringify(body)).not.toMatch(/hidden\.test|\.m87|stdout|stderr|auth\.json/)
  }
  for (const locale of ['en', 'zh']) {
    await page.goto('/' + locale + '/engineering-evidence')
    await expect(page.locator('html')).toHaveAttribute('lang', locale)
    await expect(page.locator('article')).toHaveCount(3)
    await expect(page.locator('main')).toContainText(locale === 'zh' ? '执行' : 'Execute')
    await expect(page.locator('main')).toContainText('118/118')
  }
})
