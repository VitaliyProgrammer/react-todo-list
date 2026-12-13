import TodoItem from './TodoItem'

function TodoList({ todos }) {
  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        // key goes on the element returned from map(), not inside TodoItem
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  )
}

export default TodoList
