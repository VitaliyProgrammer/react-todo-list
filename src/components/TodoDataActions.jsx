import { useState } from 'react'
import { downloadTodos, parseTodosFile } from '../utils/todoFile'

function TodoDataActions({ todos, onImport }) {
  // { type: 'success' | 'error', text } or null
  const [status, setStatus] = useState(null)

  const handleExport = () => {
    downloadTodos(todos)
    setStatus(null)
  }

  // async handler: file.text() returns a Promise — no FileReader, no effects
  const handleFileChange = async (e) => {
    const input = e.target
    const file = input.files[0]
    // Reset so choosing the SAME file again still triggers onChange
    input.value = ''
    if (!file) return

    try {
      const { todos: imported, skipped } = parseTodosFile(await file.text())

      // Replacing the whole list can't be undone: worth one confirmation
      const confirmed =
        todos.length === 0 ||
        window.confirm(
          `Замінити поточний список (${todos.length}) імпортованим (${imported.length})?`,
        )
      if (!confirmed) return

      onImport(imported)
      setStatus({
        type: 'success',
        text:
          `Імпортовано завдань: ${imported.length}` +
          (skipped ? `, пропущено некоректних: ${skipped}` : ''),
      })
    } catch (error) {
      setStatus({ type: 'error', text: error.message })
    }
  }

  return (
    <div className="data-actions">
      <button
        type="button"
        className="secondary-button"
        onClick={handleExport}
        disabled={todos.length === 0}
      >
        ⬇ Експорт JSON
      </button>

      {/* A styled <label> opens the hidden file picker */}
      <label className="secondary-button">
        ⬆ Імпорт JSON
        <input
          type="file"
          accept="application/json,.json"
          className="visually-hidden"
          onChange={handleFileChange}
        />
      </label>

      {status && (
        <p
          className={`data-status ${status.type}`}
          role={status.type === 'error' ? 'alert' : 'status'}
        >
          {status.text}
        </p>
      )}
    </div>
  )
}

export default TodoDataActions
