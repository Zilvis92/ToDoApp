import './TodoItem.css';

function TodoItem({ todo, deleteTodo, toggleComplete }) {
  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div 
        className="todo-text"
        onClick={() => toggleComplete(todo.id)}
      >
        {todo.text}
      </div>
      <div className="icons">
        <button 
          onClick={() => deleteTodo(todo.id)}
          className="delete-icon"
        >
          <i className="fas fa-trash"></i>
        </button>
      </div>
    </div>
  )
}

export default TodoItem;