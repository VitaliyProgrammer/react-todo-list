import { CATEGORIES, PRIORITIES } from '../constants/todo'
import { createTodo } from './todos'
import { getLocalISODate } from './date'

const FILE_VERSION = 1

export const downloadTodos = (todos) => {
  const json = JSON.stringify({ version: FILE_VERSION, todos }, null, 2)
  const blob = new Blob([json], { type: 'application/json' })
  const url = URL.createObjectURL(blob)

  const link = document.createElement('a')
  link.href = url
  link.download = `todos-${getLocalISODate()}.json`
  link.click()

  URL.revokeObjectURL(url)
}

const isOneOf = (value, allowed) => Object.values(allowed).includes(value)
const isDateOnly = (value) =>
  typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)
const isValidTimestamp = (value) =>
  typeof value === 'string' && !Number.isNaN(Date.parse(value))

const normalizeTodo = (raw) => {
  if (typeof raw !== 'object' || raw === null) return null

  const text = typeof raw.text === 'string' ? raw.text.trim() : ''
  if (!text) return null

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

export const parseTodosFile = (jsonText) => {
  let data
  try {
    data = JSON.parse(jsonText)
  } catch {
    throw new Error('Файл не є коректним JSON')
  }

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
