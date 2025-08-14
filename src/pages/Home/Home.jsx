import { useState } from 'react';
import TodoForm from '../../components/TodoForm/TodoForm';
import TodoList from '../../components/TodoList/TodoList';
import './Home.css';

function Home() {
  const [todos, setTodos] = useState([])

  const addTodo = ({ text, status }) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: status === 'completed'
    }
    setTodos([...todos, newTodo])
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const toggleComplete = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const editTodo = (id, newText) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, text: newText } : todo
    ))
  }

  return (
    <div className="home-container">
      <h1 className="home-title">Užduočių sąrašas</h1>
      <TodoForm addTodo={addTodo} />
      <TodoList 
        todos={todos} 
        deleteTodo={deleteTodo} 
        toggleComplete={toggleComplete}
        editTodo={editTodo} 
      />
    </div>
  )
}

export default Home;