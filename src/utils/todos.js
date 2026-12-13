import { FILTERS } from '../constants/filters'
import {
  ALL_CATEGORIES,
  PRIORITIES,
  PRIORITY_OPTIONS,
} from '../constants/todo'
import { SORTS } from '../constants/sort'

// 'high' → 0, 'medium' → 1, 'low' → 2 (taken from the options order)
const PRIORITY_RANK = Object.fromEntries(
  PRIORITY_OPTIONS.map(({ value }, index) => [value, index]),
)

const COMPARATORS = {
  // ISO timestamps compare correctly as strings
  [SORTS.NEWEST]: (a, b) => b.createdAt.localeCompare(a.createdAt),
  [SORTS.ALPHABET]: (a, b) => a.text.localeCompare(b.text, 'uk'),
  [SORTS.PRIORITY]: (a, b) =>
    PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority],
}

// The only place that knows the shape of a todo object.
// Takes an object: easier to read and to extend than positional arguments.
export const createTodo = ({
  text,
  completed = false,
  priority = PRIORITIES.MEDIUM,
  category = null,
  deadline = null, // 'YYYY-MM-DD' or null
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

// Pure functions: same input → same output, no state, easy to test.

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

// Case-insensitive substring search; an empty query means "no search".
export const searchTodos = (todos, query) => {
  const normalized = query.trim().toLocaleLowerCase('uk')
  if (!normalized) return todos
  return todos.filter((todo) =>
    todo.text.toLocaleLowerCase('uk').includes(normalized),
  )
}

// toSorted() returns a NEW array. sort() would mutate the array in state!
// Both are stable: equal items keep their manual order.
export const sortTodos = (todos, sort) => {
  const compare = COMPARATORS[sort]
  return compare ? todos.toSorted(compare) : todos // MANUAL: as stored
}

// The whole "what does the user see" pipeline in one place.
export const getVisibleTodos = (todos, { filter, category, query, sort }) => {
  const byStatus = filterByStatus(todos, filter)
  const byCategory = filterByCategory(byStatus, category)
  const found = searchTodos(byCategory, query)
  return sortTodos(found, sort)
}
