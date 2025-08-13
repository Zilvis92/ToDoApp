import { useState } from 'react';
import './TodoForm.css';

function TodoForm({ addTodo }) {
  const [text, setText] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    addTodo(text)
    setText('')
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="input-group">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Įveskite užduotį..."
          className="todo-input"
        />
        <button type="submit" className="todo-button">Pridėti</button>
      </div>
    </form>
  )
}

export default TodoForm;