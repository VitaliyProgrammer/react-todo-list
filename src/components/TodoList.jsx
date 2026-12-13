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
  // Drag state is only needed for highlighting, so it lives here, not in App.
  const [draggedId, setDraggedId] = useState(null)
  const [overId, setOverId] = useState(null)

  const resetDrag = () => {
    setDraggedId(null)
    setOverId(null)
  }

  // Native HTML5 drag & drop events, no library.
  const getDragProps = (id) => ({
    draggable: true,
    onDragStart: (e) => {
      setDraggedId(id)
      e.dataTransfer.effectAllowed = 'move'
      e.dataTransfer.setData('text/plain', id) // Firefox won't start a drag without data
    },
    onDragOver: (e) => {
      e.preventDefault() // by default an element does NOT accept drops
      setOverId(id)
    },
    onDrop: (e) => {
      e.preventDefault()
      if (draggedId && draggedId !== id) {
        onReorder(draggedId, id)
      }
      resetDrag()
    },
    onDragEnd: resetDrag, // fires even when dropped outside the list
  })

  // Dragging down puts the todo AFTER the target, dragging up — BEFORE it.
  // The highlight must show the same side, otherwise it lies to the user.
  const getDropPosition = (id) => {
    if (!draggedId || id !== overId || id === draggedId) return null
    const draggedIndex = todos.findIndex((todo) => todo.id === draggedId)
    const overIndex = todos.findIndex((todo) => todo.id === id)
    return draggedIndex < overIndex ? 'below' : 'above'
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        // key goes on the element returned from map(), not inside TodoItem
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
