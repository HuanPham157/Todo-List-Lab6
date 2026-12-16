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

test('completes and deletes tasks in the browser', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => localStorage.clear())
  await page.reload()
  await page.getByLabel('Tên công việc').fill('Nộp bài')
  await page.getByRole('button', { name: /Thêm/ }).click()
  await page.getByRole('checkbox', { name: 'Nộp bài' }).check()
  await expect(page.getByText('Còn 0 việc', { exact: true })).toBeVisible()
  await page.getByRole('button', { name: 'Xóa Nộp bài' }).click()
  await expect(page.getByText('Nộp bài')).not.toBeVisible()
})

test('filters active and completed tasks', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => localStorage.clear())
  await page.reload()
  const input = page.getByLabel('Tên công việc')
  await input.fill('Đang làm')
  await page.getByRole('button', { name: /Thêm/ }).click()
  await input.fill('Đã hoàn thành')
  await page.getByRole('button', { name: /Thêm/ }).click()
  await page.getByRole('checkbox', { name: 'Đã hoàn thành' }).check()

  await page.getByRole('button', { name: 'Chưa xong' }).click()
  await expect(page.getByText('Đang làm')).toBeVisible()
  await expect(page.getByText('Đã hoàn thành')).not.toBeVisible()

  await page.getByRole('button', { name: 'Đã xong' }).click()
  await expect(page.getByText('Đã hoàn thành')).toBeVisible()
  await expect(page.getByText('Đang làm')).not.toBeVisible()
})

test('shows the crash test button only with debug query parameter', async ({ page }) => {
  await page.goto('/?debug=1')
  await expect(page.getByRole('button', { name: 'Gây lỗi thử' })).toBeVisible()
})
