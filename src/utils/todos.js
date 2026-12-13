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

// The whole "what does the user see" pipeline in one place.
export const getVisibleTodos = (todos, { filter, category }) =>
  filterByCategory(filterByStatus(todos, filter), category)
