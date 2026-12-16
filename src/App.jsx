import { useState } from 'react'
import { createTask, loadTasks, saveTasks } from './lib/todo.js'

function createId() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`
}

export default function App() {
  const [tasks, setTasks] = useState(loadTasks)
  const [title, setTitle] = useState('')
  const [error, setError] = useState('')

  function handleAdd(event) {
    event.preventDefault()
    try {
      const task = createTask(title, createId())
      const nextTasks = [...tasks, task]
      setTasks(nextTasks)
      saveTasks(nextTasks)
      setTitle('')
      setError('')
    } catch (validationError) {
      setError(validationError.message)
    }
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Việc học của tôi - Trang chủ">
          <span className="brand-mark" aria-hidden="true">✓</span>
          <span>
            <strong>Việc học của tôi</strong>
            <small>Danh sách bài tập</small>
          </span>
        </a>
        <span className="header-note"><span className="status-dot" /> Không gian tập trung</span>
      </header>

      <main className="workspace">
        <section className="intro" aria-labelledby="page-title">
          <div className="eyebrow"><span aria-hidden="true">✦</span> HỌC TẬP CÓ KẾ HOẠCH</div>
          <h1 id="page-title">Một việc mỗi lần.<br /><span>Tiến bộ mỗi ngày.</span></h1>
          <p>Ghi lại điều cần làm, rồi dành sự tập trung cho việc quan trọng nhất.</p>
        </section>

        <section className="todo-card" aria-label="Danh sách công việc">
          <div className="card-heading">
            <div>
              <p className="section-kicker">HÔM NAY</p>
              <h2>Danh sách công việc</h2>
            </div>
            <span className="progress-badge">{tasks.length} VIỆC</span>
          </div>

          <form className="add-form" onSubmit={handleAdd} noValidate>
            <label className="sr-only" htmlFor="task-title">Tên công việc</label>
            <input
              id="task-title"
              type="text"
              maxLength={120}
              placeholder="Ví dụ: Ôn bài kiểm tra giữa kỳ..."
              value={title}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'task-error' : 'task-hint'}
              onChange={(event) => {
                setTitle(event.target.value)
                if (error) setError('')
              }}
            />
            <button className="add-button" type="submit">＋ Thêm</button>
          </form>
          <div className="input-meta">
            {error
              ? <p className="form-error" id="task-error" role="alert">{error}</p>
              : <p className="form-hint" id="task-hint">Tối đa 100 ký tự</p>}
            <span>{title.trim().length}/100</span>
          </div>

          <ul className="task-list">
            {tasks.map((task) => (
              <li className="task-row" key={task.id}>
                <span className="task-title">{task.title}</span>
              </li>
            ))}
            {tasks.length === 0 && (
              <li className="empty-state">
                <span className="empty-icon" aria-hidden="true">✦</span>
                <strong>Sẵn sàng cho việc đầu tiên?</strong>
                <span>Thêm một công việc để bắt đầu kế hoạch học tập của bạn.</span>
              </li>
            )}
          </ul>
          <footer className="list-footer">
            <span><span className="footer-sparkle" aria-hidden="true">✦</span> Tiến độ nhỏ tạo nên khác biệt lớn.</span>
            <span className="remaining-count">Còn {tasks.length} việc</span>
          </footer>
        </section>
        <p className="privacy-note"><span aria-hidden="true">▣</span> Danh sách được lưu riêng trên thiết bị của bạn.</p>
      </main>
    </div>
  )
}
