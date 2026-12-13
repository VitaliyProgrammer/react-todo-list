import { useState } from 'react'
import TodoList from './components/TodoList'
import EmptyState from './components/EmptyState'

// Created once when the module loads, not on every render.
const INITIAL_TODOS = [
  {
    id: crypto.randomUUID(),
    text: 'Пройти курс React',
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: crypto.randomUUID(),
    text: 'Зробити домашнє завдання',
    completed: false,
    createdAt: new Date().toISOString(),
  },
]

function App() {
  // Single source of truth: every child reads todos from here via props.
  const [todos] = useState(INITIAL_TODOS)

  return (
    <div className="app">
      <h1>📝 My Todo List</h1>

      {todos.length === 0 ? (
        <EmptyState>Завдань поки немає. Додайте перше!</EmptyState>
      ) : (
        <TodoList todos={todos} />
      )}
    </div>
  )
}

export default App
