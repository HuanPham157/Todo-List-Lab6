import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import App from './App.jsx'

it('shows the Todo app heading and starter state', () => {
  render(<App />)
  expect(screen.getByRole('heading', { name: /Tiến bộ mỗi ngày/ })).toBeInTheDocument()
  expect(screen.getByText('Sẵn sàng cho việc đầu tiên?')).toBeInTheDocument()
})
