import { useState } from 'react'
import {
  CATEGORY_OPTIONS,
  PRIORITIES,
  PRIORITY_OPTIONS,
} from '../constants/todo'
import { getLocalISODate } from '../utils/date'

// <select> works with strings, so "no category" is '' in the form and null in data
const NO_CATEGORY = ''

const EMPTY_TODO_ERROR = 'Введіть текст завдання'

function TodoForm({ onAddTodo }) {
  // UI state of the form only — the rest of the app doesn't need it.
  const [inputValue, setInputValue] = useState('')
  const [priority, setPriority] = useState(PRIORITIES.MEDIUM)
  const [category, setCategory] = useState(NO_CATEGORY)
  const [deadline, setDeadline] = useState('')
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

    onAddTodo({
      text,
      priority,
      category: category || null,
      deadline: deadline || null,
    })
    // Text and deadline are unique per todo, so they are reset;
    // priority and category are kept for the next todo.
    setInputValue('')
    setDeadline('')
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

      <div className="form-options">
        <label className="form-field">
          <span className="form-field-label">Пріоритет</span>
          <select
            className="form-select"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            {PRIORITY_OPTIONS.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>

        <label className="form-field">
          <span className="form-field-label">Категорія</span>
          <select
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value={NO_CATEGORY}>Без категорії</option>
            {CATEGORY_OPTIONS.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>

        <label className="form-field">
          <span className="form-field-label">Дедлайн</span>
          <input
            type="date"
            className="form-select"
            min={getLocalISODate()}
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
          />
        </label>
      </div>
    </form>
  )
}

export default TodoForm
