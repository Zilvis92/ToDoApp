import { useEffect, useState } from "react";
import { getTodos, addTodo, deleteTodo, updateTodo } from "../api/todos";

export function useTodos() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    getTodos()
      .then(res => setTodos(res.data))
      .catch(err => console.error("❌ Klaida gaunant:", err));
  }, []);

  const handleAdd = async (todo) => {
    const res = await addTodo(todo);
      return setTodos([...todos, res.data]);
  };

  const handleDelete = async (id) => {
    await deleteTodo(id);
      return setTodos(todos.filter(t => t.id !== id));
  };

  const handleToggle = async (id) => {
    const current = todos.find(t => t.id === id);
    const newStatus = current.status === "completed" ? "incomplete" : "completed";

    const res = await updateTodo(id, { ...current, status: newStatus });
      return setTodos(todos.map(t_1 => (t_1.id === id ? res.data : t_1)));
  };

  const handleEdit = async (id, newText) => {
    const current = todos.find(t => t.id === id);
    const res = await updateTodo(id, { ...current, text: newText });
      return setTodos(todos.map(t_1 => (t_1.id === id ? res.data : t_1)));
  };

  return { todos, handleAdd, handleDelete, handleToggle, handleEdit };
}