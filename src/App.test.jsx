import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, expect, it } from 'vitest'
import App from './App.jsx'

beforeEach(() => localStorage.clear())
afterEach(() => {
  cleanup()
  window.history.replaceState({}, '', '/')
})

it('adds a valid task and updates the task count', async () => {
  const user = userEvent.setup()
  render(<App />)
  await user.type(screen.getByLabelText('Tên công việc'), 'Mua sữa')
  await user.click(screen.getByRole('button', { name: /Thêm/ }))
  expect(screen.getByText('Mua sữa')).toBeInTheDocument()
  expect(screen.getByText('Còn 1 việc')).toBeInTheDocument()
})

it('marks a task complete and updates the remaining count', async () => {
  const user = userEvent.setup()
  render(<App />)
  await user.type(screen.getByLabelText('Tên công việc'), 'Ôn bài')
  await user.click(screen.getByRole('button', { name: /Thêm/ }))
  await user.click(screen.getByRole('checkbox', { name: 'Ôn bài' }))
  expect(screen.getByText('Còn 0 việc')).toBeInTheDocument()
})

it('deletes a task from the list', async () => {
  const user = userEvent.setup()
  render(<App />)
  await user.type(screen.getByLabelText('Tên công việc'), 'Đọc sách')
  await user.click(screen.getByRole('button', { name: /Thêm/ }))
  await user.click(screen.getByRole('button', { name: 'Xóa Đọc sách' }))
  expect(screen.queryByText('Đọc sách')).not.toBeInTheDocument()
  expect(screen.getByText('Còn 0 việc')).toBeInTheDocument()
})

it('filters tasks by active and completed status', async () => {
  const user = userEvent.setup()
  render(<App />)
  const input = screen.getByLabelText('Tên công việc')
  await user.type(input, 'Việc đang làm')
  await user.click(screen.getByRole('button', { name: /Thêm/ }))
  await user.type(input, 'Việc đã xong')
  await user.click(screen.getByRole('button', { name: /Thêm/ }))
  await user.click(screen.getByRole('checkbox', { name: 'Việc đã xong' }))

  await user.click(screen.getByRole('button', { name: 'Chưa xong' }))
  expect(screen.getByText('Việc đang làm')).toBeInTheDocument()
  expect(screen.queryByText('Việc đã xong')).not.toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: 'Đã xong' }))
  expect(screen.getByText('Việc đã xong')).toBeInTheDocument()
  expect(screen.queryByText('Việc đang làm')).not.toBeInTheDocument()
})

it('shows the test crash button only in debug mode', () => {
  window.history.replaceState({}, '', '/?debug=1')
  render(<App />)
  expect(screen.getByRole('button', { name: 'Gây lỗi thử' })).toBeInTheDocument()
})

it('shows an error and does not add a blank task', async () => {
  const user = userEvent.setup()
  render(<App />)
  await user.type(screen.getByLabelText('Tên công việc'), '   ')
  await user.click(screen.getByRole('button', { name: /Thêm/ }))
  expect(screen.getByRole('alert')).toHaveTextContent('1 đến 100 ký tự')
  expect(screen.getByText('Còn 0 việc')).toBeInTheDocument()
})

it('rejects a title longer than 100 characters', async () => {
  const user = userEvent.setup()
  render(<App />)
  await user.type(screen.getByLabelText('Tên công việc'), 'x'.repeat(101))
  await user.click(screen.getByRole('button', { name: /Thêm/ }))
  expect(screen.getByRole('alert')).toHaveTextContent('1 đến 100 ký tự')
  expect(screen.queryByText('x'.repeat(101))).not.toBeInTheDocument()
})
