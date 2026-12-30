import { test, expect } from '@playwright/test'
test('toolkit routes and filters', async ({page}) => {
 await page.goto('/tools')
 await expect(page).toHaveURL(/\/en\/tools\/?$/)
 for(const locale of ['en','zh']){
  await page.goto('/'+locale+'/tools')
  await expect(page.locator('#library article:visible')).toHaveCount(30)
  await page.locator('#more').click()
  await expect(page.locator('#library article:visible')).toHaveCount(60)
  await page.locator('[data-view=daily]').click()
  await expect(page.locator('#library article:visible:not([data-daily])')).toHaveCount(0)
  await expect(page.locator('#library article[data-daily]:visible')).toHaveCount(30)
  await page.locator('[data-view=library]').click()
  await page.getByRole('button',{name:'Quality'}).click()
  await expect(page.locator('#library article:visible:not([data-type=Quality])')).toHaveCount(0)
  await expect(page.locator('#library #axe-core')).toBeVisible()
 }
})
