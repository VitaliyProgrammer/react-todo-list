import { FILTERS } from '../constants/filters'
import { ALL_CATEGORIES } from '../constants/todo'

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

// The whole "what does the user see" pipeline in one place.
export const getVisibleTodos = (todos, { filter, category, query }) =>
  searchTodos(filterByCategory(filterByStatus(todos, filter), category), query)
