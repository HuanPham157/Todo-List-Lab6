import { expect, test } from '@playwright/test'

test('opens the Todo starter page', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: /Tiến bộ mỗi ngày/ })).toBeVisible()
  await expect(page.getByText('Nội dung cố tình sai')).toBeVisible()
})
