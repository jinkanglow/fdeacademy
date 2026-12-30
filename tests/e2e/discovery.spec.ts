import { test, expect } from '@playwright/test'
import { AxeBuilder } from '@axe-core/playwright'
import { rank } from '../../worker/ranking'

test('bilingual discovery, safe rendering, comparison and export', async ({page})=>{
 const results = ['one','two','three','four'].map(name=>rank({
  full_name:'org/'+name,description:'<script>bad()</script>',language:'Python'
 },['agent'],Date.now(),true,null))
 await page.route('**/api/github/search?*',route=>route.fulfill({json:{
  results,verified:'2026-12-28T00:00:00Z',phrases:['agent'],page:1,more:false
 }}))
 for(const locale of ['en','zh']){
  await page.goto('/'+locale+'/discover')
  await page.getByRole('searchbox').fill('agent')
  await page.locator('main form button').click()
  await expect(page.locator('#results article')).toHaveCount(4)
  await expect(page.locator('#results')).toContainText('<script>bad()</script>')
  const boxes = page.locator('#results input')
  for(let i=0;i<3;i++) await boxes.nth(i).check()
  await expect(boxes.last()).toBeDisabled()
  await expect(page.locator('#selected article')).toHaveCount(3)
  const download = page.waitForEvent('download')
  await page.locator('#results button').first().click()
  expect((await download).suggestedFilename()).toBe('org-one.json')
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true)
  const audit = await new AxeBuilder({page}).include('main').withTags(['wcag2a','wcag2aa']).analyze()
  expect(audit.violations.map(v=>v.id)).toEqual([])
 }
})
