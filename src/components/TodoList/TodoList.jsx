import TodoItem from '../TodoItem/TodoItem.jsx';
import './TodoList.css';

function TodoList({ todos, deleteTodo, toggleComplete }) {
  return (
    <div className="todo-list">
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          deleteTodo={deleteTodo}
          toggleComplete={toggleComplete}
        />
      ))}
    </div>
  )
}

export default TodoList;