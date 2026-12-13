import { useState } from 'react'

const EMPTY_TODO_ERROR = 'Введіть текст завдання'

function TodoForm({ onAddTodo }) {
  // UI state of the form only — the rest of the app doesn't need it.
  const [inputValue, setInputValue] = useState('')
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setInputValue(e.target.value)
    // Hide the error as soon as the user starts fixing the input.
    setError('')
  }

  const handleSubmit = (e) => {
    // Prevent the browser's default form submission (full page reload).
    e.preventDefault()

    const text = inputValue.trim()

    if (!text) {
      setError(EMPTY_TODO_ERROR)
      return
    }

    onAddTodo(text)
    setInputValue('')
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="todo-input"
        placeholder="Що потрібно зробити?"
        aria-label="Нове завдання"
        aria-invalid={Boolean(error)}
        value={inputValue}
        onChange={handleChange}
      />
      <button type="submit" className="add-button">
        Додати
      </button>
      {error && (
        <p className="error-message" role="alert">
          {error}
        </p>
      )}
    </form>
  )
}

export default TodoForm
