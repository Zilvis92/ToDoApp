function TodoItem({ todo, deleteTodo, toggleComplete }) {
  return (
    <li>
      <span 
        style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}
        onClick={() => toggleComplete(todo.id)}
      >
        {todo.text}
      </span>
      <button onClick={() => deleteTodo(todo.id)}>Ištrinti</button>
    </li>
  )
}

export default TodoItem;