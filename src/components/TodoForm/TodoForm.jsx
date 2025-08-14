// import { useState } from 'react';
// import './TodoForm.css';

// function TodoForm({ addTodo }) {
//   const [text, setText] = useState('')

//   const handleSubmit = (e) => {
//     e.preventDefault()
//     if (!text.trim()) return
//     addTodo(text)
//     setText('')
//   }

//   return (
//     <form className="todo-form" onSubmit={handleSubmit}>
//       <div className="input-group">
//         <input
//           type="text"
//           value={text}
//           onChange={(e) => setText(e.target.value)}
//           placeholder="Įveskite užduotį..."
//           className="todo-input"
//         />
//         <button type="submit" className="todo-button">Pridėti</button>
//       </div>
//     </form>
//   )
// }

// export default TodoForm;

import { useState } from 'react';
import Modal from '../TodoModal/TodoModal.jsx';
import './TodoForm.css';

function TodoForm({ addTodo }) {
  const [text, setText] = useState('');
  const [status, setStatus] = useState('incomplete');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    addTodo({ text, status });
    setText('');
    setStatus('incomplete');
    setIsModalOpen(false);
  };

  return (
    <div>
      <button className="open-modal-btn" onClick={() => setIsModalOpen(true)}>
        Pridėti užduotį
      </button>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <h2>Pridėti naują užduotį</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Įveskite užduotį..."
            className="todo-input"
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="todo-select"
          >
            <option value="incomplete">Incomplete</option>
            <option value="completed">Completed</option>
          </select>

          <div className="modal-buttons">
            <button type="submit" className="todo-button">Pridėti</button>
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="cancel-btn"
            >
              Atšaukti
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export default TodoForm;