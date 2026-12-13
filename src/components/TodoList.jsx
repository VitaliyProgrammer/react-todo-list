import { useState } from 'react'
import TodoItem from './TodoItem'

function TodoList({
  todos,
  canReorder,
  onToggle,
  onUpdate,
  onDelete,
  onReorder,
}) {
  const [draggedId, setDraggedId] = useState(null)
  const [overId, setOverId] = useState(null)

  const resetDrag = () => {
    setDraggedId(null)
    setOverId(null)
  }

  const getDragProps = (id) => ({
    draggable: true,
    onDragStart: (e) => {
      setDraggedId(id)
      e.dataTransfer.effectAllowed = 'move'
      e.dataTransfer.setData('text/plain', id)
    },
    onDragOver: (e) => {
      e.preventDefault()
      setOverId(id)
    },
    onDrop: (e) => {
      e.preventDefault()
      if (draggedId && draggedId !== id) {
        onReorder(draggedId, id)
      }
      resetDrag()
    },
    onDragEnd: resetDrag,
  })

  const getDropPosition = (id) => {
    if (!draggedId || id !== overId || id === draggedId) return null
    const draggedIndex = todos.findIndex((todo) => todo.id === draggedId)
    const overIndex = todos.findIndex((todo) => todo.id === id)
    return draggedIndex < overIndex ? 'below' : 'above'
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          dragProps={canReorder ? getDragProps(todo.id) : null}
          isDragging={todo.id === draggedId}
          dropPosition={getDropPosition(todo.id)}
          onToggle={onToggle}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}

export default TodoList
