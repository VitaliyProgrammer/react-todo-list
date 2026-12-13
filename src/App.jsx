import { useState } from 'react'
import TodoForm from './components/TodoForm'
import TodoFilters from './components/TodoFilters'
import TodoStats from './components/TodoStats'
import TodoList from './components/TodoList'
import EmptyState from './components/EmptyState'
import { FILTERS } from './constants/filters'
import { PRIORITIES } from './constants/todo'
import './styles/App.css'

// The only place that knows the shape of a todo object.
// Takes an object: easier to read and to extend than positional arguments.
const createTodo = ({ text, priority = PRIORITIES.MEDIUM }) => ({
  id: crypto.randomUUID(),
  text,
  completed: false,
  priority,
  createdAt: new Date().toISOString(),
})

// Created once when the module loads, not on every render.
const INITIAL_TODOS = [
  createTodo({ text: 'Пройти курс React', priority: PRIORITIES.HIGH }),
  createTodo({ text: 'Зробити домашнє завдання' }),
]

// Pure function: same input → same output, easy to read and to test.
const filterTodos = (todos, filter) => {
  if (filter === FILTERS.ACTIVE) {
    return todos.filter((todo) => !todo.completed)
  }
  if (filter === FILTERS.COMPLETED) {
    return todos.filter((todo) => todo.completed)
  }
  return todos
}

const NO_TODOS_MESSAGE = 'Завдань поки немає. Додайте перше!'

// Shown when there are todos, but none of them match the current filter.
// ALL is not here: with at least one todo, the "all" view is never empty.
const EMPTY_FILTER_MESSAGES = {
  [FILTERS.ACTIVE]: 'Активних завдань немає. Усе виконано 🎉',
  [FILTERS.COMPLETED]: 'Виконаних завдань ще немає',
}

function App() {
  // Single source of truth: every child reads todos from here via props.
  const [todos, setTodos] = useState(INITIAL_TODOS)
  const [filter, setFilter] = useState(FILTERS.ALL)

  // Derived data: calculated on every render, never stored in state.
  const filteredTodos = filterTodos(todos, filter)
  const emptyMessage =
    todos.length === 0 ? NO_TODOS_MESSAGE : EMPTY_FILTER_MESSAGES[filter]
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

      {filteredTodos.length === 0 ? (
        <EmptyState>{emptyMessage}</EmptyState>
      ) : (
        <TodoList
          todos={filteredTodos}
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
