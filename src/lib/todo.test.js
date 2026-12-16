import { beforeEach, describe, expect, it } from 'vitest'
import {
  countRemaining,
  createTask,
  filterTasks,
  loadTasks,
  removeTask,
  saveTasks,
  toggleTask,
} from './todo.js'

describe('createTask', () => {
  it('trims whitespace around a valid title', () => {
    expect(createTask('  Ôn bài  ', '1').title).toBe('Ôn bài')
  })

  it('accepts a one-character title', () => {
    expect(createTask('a', '1').title).toBe('a')
  })

  it('rejects a title containing only spaces', () => {
    expect(() => createTask('   ', '1')).toThrow()
  })

  it('accepts a title of exactly 100 characters', () => {
    expect(createTask('a'.repeat(100), '1').title).toHaveLength(100)
  })

  it('rejects a title longer than 100 characters', () => {
    expect(() => createTask('a'.repeat(101), '1')).toThrow()
  })
})

describe('task storage', () => {
  beforeEach(() => localStorage.clear())

  it('saves and reloads the task list', () => {
    const tasks = [{ id: '1', title: 'Ôn bài', completed: false }]
    saveTasks(tasks)
    expect(loadTasks()).toEqual(tasks)
  })
})

describe('task completion and removal', () => {
  const tasks = [
    { id: '1', title: 'Ôn bài', completed: false },
    { id: '2', title: 'Đọc sách', completed: true },
  ]

  it('toggles completion without mutating the input list', () => {
    expect(toggleTask(tasks, '1')[0].completed).toBe(true)
    expect(tasks[0].completed).toBe(false)
  })

  it('removes only the task with the matching id', () => {
    expect(removeTask(tasks, '1')).toEqual([tasks[1]])
  })

  it('counts only unfinished tasks, including an empty list', () => {
    expect(countRemaining(tasks)).toBe(1)
    expect(countRemaining([])).toBe(0)
  })

  it('filters all, active, and completed tasks', () => {
    expect(filterTasks(tasks, 'all')).toHaveLength(2)
    expect(filterTasks(tasks, 'active')).toEqual([tasks[0]])
    expect(filterTasks(tasks, 'done')).toEqual([tasks[1]])
  })
})
