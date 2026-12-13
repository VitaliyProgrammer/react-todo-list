import { useState } from 'react'
import TodoForm from './components/TodoForm'
import TodoFilters from './components/TodoFilters'
import TodoToolbar from './components/TodoToolbar'
import TodoStats from './components/TodoStats'
import TodoList from './components/TodoList'
import EmptyState from './components/EmptyState'
import TodoDataActions from './components/TodoDataActions'
import ThemeToggle from './components/ThemeToggle'
import SoundToggle from './components/SoundToggle'
import { FILTERS } from './constants/filters'
import { SORTS } from './constants/sort'
import { ALL_CATEGORIES, CATEGORIES, PRIORITIES } from './constants/todo'
import { createTodo, getVisibleTodos } from './utils/todos'
import { getLocalISODate } from './utils/date'
import { playCompleteSound } from './utils/sound'
import './styles/App.css'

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

// Start with the theme the user chose in the OS. matchMedia may be missing
// in old browsers or tests, hence the optional call.
const getInitialTheme = () =>
  window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'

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
  // Lazy initializer: React calls getInitialTheme only on the first render.
  // useState(getInitialTheme()) would call it on EVERY render and ignore the result.
  const [theme, setTheme] = useState(getInitialTheme)
  const [isSoundOn, setIsSoundOn] = useState(true)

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
    // Side effects (sound) belong in the event handler, NOT inside the
    // setTodos updater: updaters must be pure, and StrictMode runs them twice.
    const todo = todos.find((item) => item.id === id)
    if (isSoundOn && todo && !todo.completed) {
      playCompleteSound()
    }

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

  const importTodos = (imported) => {
    setTodos(imported)
  }

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((todo) => !todo.completed))
  }

  return (
    // The theme class sits on a wrapper we render ourselves.
    // Putting it on <body> would need useEffect, which this task doesn't allow.
    <div className={`page theme-${theme}`}>
      <main className="app">
        <header className="app-header">
          <h1>📝 My Todo List</h1>
          <div className="header-actions">
            <SoundToggle
              enabled={isSoundOn}
              onToggle={() => setIsSoundOn((prev) => !prev)}
            />
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
          </div>
        </header>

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

        <TodoDataActions todos={todos} onImport={importTodos} />
      </main>
    </div>
  )
}

export default App
