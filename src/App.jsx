import { useState } from 'react'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import EmptyState from './components/EmptyState'

// The only place that knows the shape of a todo object.
const createTodo = (text) => ({
  id: crypto.randomUUID(),
  text,
  completed: false,
  createdAt: new Date().toISOString(),
})

// Created once when the module loads, not on every render.
const INITIAL_TODOS = [
  createTodo('Пройти курс React'),
  createTodo('Зробити домашнє завдання'),
]

function App() {
  // Single source of truth: every child reads todos from here via props.
  const [todos, setTodos] = useState(INITIAL_TODOS)

  const addTodo = (text) => {
    setTodos((prev) => [...prev, createTodo(text)])
  }

  // New object only for the changed todo; the rest keep their references.
  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    )
  }

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  return (
    <div className="app">
      <h1>📝 My Todo List</h1>

      <TodoForm onAddTodo={addTodo} />

      {todos.length === 0 ? (
        <EmptyState>Завдань поки немає. Додайте перше!</EmptyState>
      ) : (
        <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
      )}
    </div>
  )
}

export default App
