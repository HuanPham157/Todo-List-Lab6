export const STORAGE_KEY = 'todos'

export function createTask(title, id) {
  const normalizedTitle = title.trim()
  if (normalizedTitle.length < 1 || normalizedTitle.length > 100) {
    throw new Error('Tên công việc phải dài từ 1 đến 100 ký tự.')
  }

  return { id, title: normalizedTitle, completed: false }
}

export function loadTasks() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
}

export function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

export function toggleTask(tasks, id) {
  return tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task,
  )
}

export function removeTask(tasks, id) {
  return tasks.filter((task) => task.id !== id)
}

export function countRemaining(tasks) {
  return tasks.filter((task) => !task.completed).length
}

export function filterTasks(tasks, filter) {
  if (filter === 'active') return tasks.filter((task) => !task.completed)
  if (filter === 'done') return tasks.filter((task) => task.completed)
  return tasks
}
