// import { useState, useEffect, useRef } from 'react';
// import './TodoItem.css';

// function TodoItem({ todo, deleteTodo, toggleComplete, editTodo }) {
//   const [isEditing, setIsEditing] = useState(false)
//   const [editText, setEditText] = useState(todo.text)
//   const editInputRef = useRef(null)

//   // Išorinio paspaudimo aptikimas
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (editInputRef.current && !editInputRef.current.contains(event.target)) {
//         setIsEditing(false)
//       }
//     }

//     if (isEditing) {
//       document.addEventListener('mousedown', handleClickOutside)
//     }

//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside)
//     }
//   }, [isEditing])

//   const handleEdit = () => {
//     if (editText.trim()) {
//       editTodo(todo.id, editText)
//       setIsEditing(false)
//     }
//   }

//   const handleKeyDown = (e) => {
//     if (e.key === 'Enter') {
//       handleEdit()
//     }
//   }

//   return (
//     <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
//       {isEditing ? (
//         <div className="edit-mode" ref={editInputRef}>
//           <input
//             type="text"
//             value={editText}
//             onChange={(e) => setEditText(e.target.value)}
//             onKeyDown={handleKeyDown}
//             className="edit-input"
//             autoFocus
//           />
//           <div className="actions">
//             <button onClick={handleEdit} className="save-btn">
//               <i className="fas fa-save"></i> Išsaugoti
//             </button>
//             <button 
//               onClick={() => setIsEditing(false)} 
//               className="cancel-btn"
//             >
//               <i className="fas fa-times"></i> Atšaukti
//             </button>
//           </div>
//         </div>
//       ) : (
//         <>
//           <div 
//             className="todo-text"
//             onClick={() => toggleComplete(todo)}
//           >
//             {todo.text}
//           </div>
//           <div className="actions">
//             <button 
//               onClick={() => setIsEditing(true)}
//               className="edit-btn"
//             >
//               <i className="fas fa-edit"></i> Redaguoti
//             </button>
//             <button 
//               onClick={() => deleteTodo(todo.id)}
//               className="delete-btn"
//             >
//               <i className="fas fa-trash"></i> Ištrinti
//             </button>
//           </div>
//         </>
//       )}
//     </div>
//   )
// }

// export default TodoItem;

import { useState, useEffect, useRef } from 'react';
import './TodoItem.css';

function TodoItem({ todo, deleteTodo, toggleComplete, editTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const editInputRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (editInputRef.current && !editInputRef.current.contains(event.target)) {
        setIsEditing(false);
      }
    };

    if (isEditing) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isEditing]);

  const handleEdit = () => {
    if (editText.trim()) {
      editTodo(todo.id, editText);
      setIsEditing(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleEdit();
  };

  return (
    <div className={`todo-item ${todo.status === "completed" ? 'completed' : ''}`}>
      {isEditing ? (
        <div className="edit-mode" ref={editInputRef}>
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyDown}
            className="edit-input"
            autoFocus
          />
          <div className="actions">
            <button onClick={handleEdit} className="save-btn">Išsaugoti</button>
            <button onClick={() => setIsEditing(false)} className="cancel-btn">Atšaukti</button>
          </div>
        </div>
      ) : (
        <>
          <div 
            className="todo-text"
            onClick={() => toggleComplete(todo.id)}
          >
            {todo.text}
          </div>
          <div className="actions">
            <button onClick={() => setIsEditing(true)} className="edit-btn">Redaguoti</button>
            <button onClick={() => deleteTodo(todo.id)} className="delete-btn">Ištrinti</button>
          </div>
        </>
      )}
    </div>
  );
}

export default TodoItem;