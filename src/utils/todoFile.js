import { CATEGORIES, PRIORITIES } from '../constants/todo'
import { createTodo } from './todos'
import { getLocalISODate } from './date'

const FILE_VERSION = 1

// ===== Export =====

export const downloadTodos = (todos) => {
  // A version field lets a future app version read old files correctly.
  const json = JSON.stringify({ version: FILE_VERSION, todos }, null, 2)
  const blob = new Blob([json], { type: 'application/json' })
  const url = URL.createObjectURL(blob)

  // A temporary <a download> is the standard way to save a file from JS.
  const link = document.createElement('a')
  link.href = url
  link.download = `todos-${getLocalISODate()}.json`
  link.click()

  URL.revokeObjectURL(url) // free the memory held by the blob
}

// ===== Import =====
// The file comes from the user: treat it as untrusted and validate every field.

const isOneOf = (value, allowed) => Object.values(allowed).includes(value)
const isDateOnly = (value) =>
  typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)
const isValidTimestamp = (value) =>
  typeof value === 'string' && !Number.isNaN(Date.parse(value))

// Builds a clean todo from an unknown object, or returns null if it's unusable.
const normalizeTodo = (raw) => {
  if (typeof raw !== 'object' || raw === null) return null

  const text = typeof raw.text === 'string' ? raw.text.trim() : ''
  if (!text) return null

  // id is always regenerated: duplicate or numeric ids from a file would break keys
  return createTodo({
    text,
    completed: raw.completed === true,
    priority: isOneOf(raw.priority, PRIORITIES)
      ? raw.priority
      : PRIORITIES.MEDIUM,
    category: isOneOf(raw.category, CATEGORIES) ? raw.category : null,
    deadline: isDateOnly(raw.deadline) ? raw.deadline : null,
    createdAt: isValidTimestamp(raw.createdAt) ? raw.createdAt : undefined,
  })
}

// Throws an Error with a user-friendly message when the file can't be used.
export const parseTodosFile = (jsonText) => {
  let data
  try {
    data = JSON.parse(jsonText)
  } catch {
    throw new Error('Файл не є коректним JSON')
  }

  // Accept both our format { version, todos } and a plain array
  const list = Array.isArray(data) ? data : data?.todos
  if (!Array.isArray(list)) {
    throw new Error('У файлі немає списку завдань')
  }

  const todos = list.map(normalizeTodo).filter(Boolean)
  if (list.length > 0 && todos.length === 0) {
    throw new Error('Жодне завдання у файлі не має тексту')
  }

  return { todos, skipped: list.length - todos.length }
}
