import { expect, test } from '@playwright/test'

test('opens the Todo starter page', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: /Tiến bộ mỗi ngày/ })).toBeVisible()
  await expect(page.getByText('Danh sách công việc')).toBeVisible()
})

test('adds a task and keeps it after reload', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => localStorage.clear())
  await page.reload()
  await page.getByLabel('Tên công việc').fill('Nộp báo cáo')
  await page.getByRole('button', { name: /Thêm/ }).click()
  await expect(page.getByText('Nộp báo cáo')).toBeVisible()
  await page.reload()
  await expect(page.getByText('Nộp báo cáo')).toBeVisible()
})

test('shows validation feedback for a title over 100 characters', async ({ page }) => {
  await page.goto('/')
  await page.getByLabel('Tên công việc').fill('x'.repeat(101))
  await page.getByRole('button', { name: /Thêm/ }).click()
  await expect(page.getByRole('alert')).toContainText('1 đến 100 ký tự')
})
