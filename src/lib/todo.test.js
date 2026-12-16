import { beforeEach, describe, expect, it } from 'vitest'
import { createTask, loadTasks, saveTasks } from './todo.js'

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
