import { useState } from 'react'
import TodoForm from './components/TodoForm'
import TodoFilters from './components/TodoFilters'
import TodoToolbar from './components/TodoToolbar'
import TodoStats from './components/TodoStats'
import TodoList from './components/TodoList'
import EmptyState from './components/EmptyState'
import { FILTERS } from './constants/filters'
import { SORTS } from './constants/sort'
import { ALL_CATEGORIES, CATEGORIES, PRIORITIES } from './constants/todo'
import { getVisibleTodos } from './utils/todos'
import { getLocalISODate } from './utils/date'
import './styles/App.css'

// The only place that knows the shape of a todo object.
// Takes an object: easier to read and to extend than positional arguments.
const createTodo = ({
  text,
  priority = PRIORITIES.MEDIUM,
  category = null,
  deadline = null,
}) => ({
  id: crypto.randomUUID(),
  text,
  completed: false,
  priority,
  category,
  deadline, // 'YYYY-MM-DD' or null
  createdAt: new Date().toISOString(),
})

// Created once when the module loads, not on every render.
const INITIAL_TODOS = [
  createTodo({
    text: 'Пройти курс React',
    priority: PRIORITIES.HIGH,
    category: CATEGORIES.STUDY,
    deadline: getLocalISODate(),
  }),
  createTodo({ text: 'Зробити домашнє завдання', category: CATEGORIES.STUDY }),
  createTodo({
    text: 'Купити продукти',
    priority: PRIORITIES.LOW,
    category: CATEGORIES.HOME,
  }),
]

const NO_TODOS_MESSAGE = 'Завдань поки немає. Додайте перше!'

// Shown when there are todos, but none of them match the current filter.
// ALL is not here: with at least one todo, the "all" view is never empty.
const EMPTY_FILTER_MESSAGES = {
  [FILTERS.ACTIVE]: 'Активних завдань немає. Усе виконано 🎉',
  [FILTERS.COMPLETED]: 'Виконаних завдань ще немає',
}

const NOTHING_FOUND_MESSAGE = 'Нічого не знайдено за обраними умовами'

const getEmptyMessage = ({ todos, filter, isNarrowed }) => {
  if (todos.length === 0) return NO_TODOS_MESSAGE
  if (isNarrowed) return NOTHING_FOUND_MESSAGE
  return EMPTY_FILTER_MESSAGES[filter]
}

function App() {
  // Single source of truth: every child reads todos from here via props.
  const [todos, setTodos] = useState(INITIAL_TODOS)
  const [filter, setFilter] = useState(FILTERS.ALL)
  const [category, setCategory] = useState(ALL_CATEGORIES)
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState(SORTS.MANUAL)

  // Derived data: calculated on every render, never stored in state.
  const visibleTodos = getVisibleTodos(todos, {
    filter,
    category,
    query,
    sort,
  })
  const emptyMessage = getEmptyMessage({
    todos,
    filter,
    isNarrowed: category !== ALL_CATEGORIES || query.trim() !== '',
  })
  const hasCompleted = todos.some((todo) => todo.completed)

  const addTodo = (fields) => {
    setTodos((prev) => [...prev, createTodo(fields)])
  }

  // New object only for the changed todo; the rest keep their references.
  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    )
  }

  // Generic update: merges the given fields into one todo (used by editing).
  const updateTodo = (id, changes) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, ...changes } : todo)),
    )
  }

  // Moves the dragged todo to the position of the target todo.
  const reorderTodo = (draggedId, targetId) => {
    setTodos((prev) => {
      const from = prev.findIndex((todo) => todo.id === draggedId)
      const to = prev.findIndex((todo) => todo.id === targetId)
      if (from === -1 || to === -1) return prev

      const next = [...prev] // splice mutates, so work on a copy
      const [moved] = next.splice(from, 1)
      next.splice(to, 0, moved)
      return next
    })
  }

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((todo) => !todo.completed))
  }

  return (
    <main className="app">
      <h1>📝 My Todo List</h1>

      <TodoForm onAddTodo={addTodo} />

      <TodoFilters activeFilter={filter} onFilterChange={setFilter} />

      <TodoToolbar
        query={query}
        onQueryChange={setQuery}
        category={category}
        onCategoryChange={setCategory}
        sort={sort}
        onSortChange={setSort}
      />

      {visibleTodos.length === 0 ? (
        <EmptyState>{emptyMessage}</EmptyState>
      ) : (
        <TodoList
          todos={visibleTodos}
          // Manual order only: in a sorted view the order is computed
          canReorder={sort === SORTS.MANUAL}
          onReorder={reorderTodo}
          onToggle={toggleTodo}
          onUpdate={updateTodo}
          onDelete={deleteTodo}
        />
      )}

      {/* Fragment groups siblings under one condition without an extra <div> */}
      {todos.length > 0 && (
        <>
          <TodoStats todos={todos} />
          {hasCompleted && (
            <button
              type="button"
              className="clear-button"
              onClick={clearCompleted}
            >
              Очистити виконані
            </button>
          )}
        </>
      )}
    </main>
  )
}

export default App
