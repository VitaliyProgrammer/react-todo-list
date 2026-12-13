import { FILTERS } from '../constants/filters'
import {
  ALL_CATEGORIES,
  PRIORITIES,
  PRIORITY_OPTIONS,
} from '../constants/todo'
import { SORTS } from '../constants/sort'

const PRIORITY_RANK = Object.fromEntries(
  PRIORITY_OPTIONS.map(({ value }, index) => [value, index]),
)

const COMPARATORS = {
  [SORTS.NEWEST]: (a, b) => b.createdAt.localeCompare(a.createdAt),
  [SORTS.ALPHABET]: (a, b) => a.text.localeCompare(b.text, 'uk'),
  [SORTS.PRIORITY]: (a, b) =>
    PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority],
}

export const createTodo = ({
  text,
  completed = false,
  priority = PRIORITIES.MEDIUM,
  category = null,
  deadline = null,
  createdAt = new Date().toISOString(),
}) => ({
  id: crypto.randomUUID(),
  text,
  completed,
  priority,
  category,
  deadline,
  createdAt,
})

export const filterByStatus = (todos, filter) => {
  if (filter === FILTERS.ACTIVE) {
    return todos.filter((todo) => !todo.completed)
  }
  if (filter === FILTERS.COMPLETED) {
    return todos.filter((todo) => todo.completed)
  }
  return todos
}

export const filterByCategory = (todos, category) =>
  category === ALL_CATEGORIES
    ? todos
    : todos.filter((todo) => todo.category === category)

export const searchTodos = (todos, query) => {
  const normalized = query.trim().toLocaleLowerCase('uk')
  if (!normalized) return todos
  return todos.filter((todo) =>
    todo.text.toLocaleLowerCase('uk').includes(normalized),
  )
}

export const sortTodos = (todos, sort) => {
  const compare = COMPARATORS[sort]
  return compare ? todos.toSorted(compare) : todos
}

export const getVisibleTodos = (todos, { filter, category, query, sort }) => {
  const byStatus = filterByStatus(todos, filter)
  const byCategory = filterByCategory(byStatus, category)
  const found = searchTodos(byCategory, query)
  return sortTodos(found, sort)
}
