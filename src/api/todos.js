import axios from "axios";

// Pasiimam API URL iš .env
const API_URL = import.meta.env.VITE_API_URL;

// Gauti visus
export const getTodos = () => axios.get(`${API_URL}/todos`);

// Pridėti naują
export const addTodo = (todo) =>
  axios.post(`${API_URL}/todos`, todo);

// Ištrinti
export const deleteTodo = (id) =>
  axios.delete(`${API_URL}/todos/${id}`);

// Atnaujinti statusą
export const updateTodo = (id, data) =>
  axios.put(`${API_URL}/todos/${id}`, data);