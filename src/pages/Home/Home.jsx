// import { useState, useEffect } from 'react';
// import TodoForm from '../../components/TodoForm/TodoForm';
// import TodoList from '../../components/TodoList/TodoList';
// import { getTodos, addTodo, deleteTodo, updateTodo } from '../../api/todos';
// import './Home.css';

// function Home() {
//   const [todos, setTodos] = useState([])

//   useEffect(() => {
//     fetchTodos();
//   }, []);

//   // Pasiimti todos iš serverio
//   useEffect(() => {
//     fetchTodos();
//   }, []);

//   const fetchTodos = async () => {
//     try {
//       const res = await getTodos();
//       console.log("✅ Gauti todos:", res.data);
//       setTodos(res.data);
//     } catch (err) {
//       console.error("❌ Klaida gaunant todos:", err);
//     }
//   };

//   // Pridėti naują todo
//   const handleAdd = async ({ text }) => {
//     try {
//       const res = await addTodo({ text, status: "incomplete" });
//       setTodos([...todos, res.data]);
//     } catch (err) {
//       console.error("❌ Klaida pridedant:", err);
//     }
//   };

//   // Ištrinti todo
//   const handleDelete = async (id) => {
//     try {
//       await deleteTodo(id);
//       setTodos(todos.filter(todo => todo.id !== id));
//     } catch (err) {
//       console.error("❌ Klaida trinant:", err);
//     }
//   };

//   // Pakeisti statusą
//   const handleToggle = async (todo) => {
//     try {
//       const newStatus = todo.status === "completed" ? "incomplete" : "completed";
//       const updated = { ...todo, status: newStatus };
//       const res = await updateTodo(todo.id, updated);
//       setTodos(todos.map(t => t.id === todo.id ? res.data : t));
//     } catch (err) {
//       console.error("❌ Klaida atnaujinant:", err);
//     }
//   };

//   // Redaguoti tekstą
//   const handleEdit = async (id, newText) => {
//     try {
//       const todo = todos.find(t => t.id === id);
//       const updated = { ...todo, text: newText };
//       const res = await updateTodo(id, updated);
//       setTodos(todos.map(t => t.id === id ? res.data : t));
//     } catch (err) {
//       console.error("❌ Klaida redaguojant:", err);
//     }
//   };

//   // const addTodo = ({ text, status }) => {
//   //   const newTodo = {
//   //     id: Date.now(),
//   //     text,
//   //     completed: status === 'completed'
//   //   }
//   //   setTodos([...todos, newTodo])
//   // }

//   // const deleteTodo = (id) => {
//   //   setTodos(todos.filter(todo => todo.id !== id))
//   // }

//   // const toggleComplete = (id) => {
//   //   setTodos(todos.map(todo => 
//   //     todo.id === id ? { ...todo, completed: !todo.completed } : todo
//   //   ))
//   // }

//   // const editTodo = (id, newText) => {
//   //   setTodos(todos.map(todo => 
//   //     todo.id === id ? { ...todo, text: newText } : todo
//   //   ))
//   // }

//   return (
//     <div className="home-container">
//       <h1 className="home-title">Užduočių sąrašas</h1>
//       <TodoForm addTodo={handleAdd} />
//       <TodoList 
//         todos={todos} 
//         deleteTodo={handleDelete} 
//         toggleComplete={handleToggle}
//         editTodo={handleEdit} 
//       />
//     </div>
//   )
// }

// export default Home;

import { useState, useEffect } from 'react';
import TodoForm from '../../components/TodoForm/TodoForm';
import TodoList from '../../components/TodoList/TodoList';
import { getTodos, addTodo, deleteTodo, updateTodo } from '../../api/todos';
import './Home.css';

function Home() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const res = await getTodos();
      setTodos(res.data);
    } catch (err) {
      console.error("❌ Klaida gaunant todos:", err);
    }
  };

  // Pridėti naują todo
  const handleAdd = async ({ text, status }) => {
    try {
      const res = await addTodo({ text, status }); // siunči status
      setTodos([...todos, res.data]);
    } catch (err) {
      console.error("❌ Klaida pridedant:", err);
    }
  };

  // Ištrinti todo
  const handleDelete = async (id) => {
    try {
      await deleteTodo(id);
      setTodos(todos.filter(todo => todo.id !== id));
    } catch (err) {
      console.error("❌ Klaida trinant:", err);
    }
  };

  // Pakeisti statusą
  const handleToggle = async (id) => {
    try {
      const todo = todos.find(t => t.id === id);
      const newStatus = todo.status === "completed" ? "incomplete" : "completed";
      const updated = { ...todo, status: newStatus };
      const res = await updateTodo(id, updated);
      setTodos(todos.map(t => t.id === id ? res.data : t));
    } catch (err) {
      console.error("❌ Klaida atnaujinant:", err);
    }
  };

  // Redaguoti tekstą
  const handleEdit = async (id, newText) => {
    try {
      const todo = todos.find(t => t.id === id);
      const updated = { ...todo, text: newText };
      const res = await updateTodo(id, updated);
      setTodos(todos.map(t => t.id === id ? res.data : t));
    } catch (err) {
      console.error("❌ Klaida redaguojant:", err);
    }
  };

  return (
    <div className="home-container">
      <h1 className="home-title">Užduočių sąrašas</h1>
      <TodoForm addTodo={handleAdd} />
      <TodoList 
        todos={todos} 
        deleteTodo={handleDelete} 
        toggleComplete={handleToggle}
        editTodo={handleEdit} 
      />
    </div>
  );
}

export default Home;