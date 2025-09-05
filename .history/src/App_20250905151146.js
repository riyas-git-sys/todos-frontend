import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

// Define the base URL for our API
const API_BASE = "http://localhost:8000";

function App() {
  // State to hold the list of todos
  const [todos, setTodos] = useState([]);
  // State to hold the input for a new todo
  const [newTask, setNewTask] = useState('');

  // Function to fetch todos from the backend (GET)
  const fetchTodos = async () => {
    try {
      const response = await axios.get(`${API_BASE}/todos`);
      setTodos(response.data);
    } catch (error) {
      console.error("Error fetching todos:", error);
    }
  };

  // Function to create a new todo (POST)
  const createTodo = async () => {
    if (!newTask.trim()) return; // Don't add empty tasks
    try {
      // We are sending the 'task' as a query parameter, matching our FastAPI endpoint
      await axios.post(`${API_BASE}/todos?task=${encodeURIComponent(newTask)}`);
      setNewTask(''); // Clear the input field
      fetchTodos();    // Re-fetch the list to show the new todo
    } catch (error) {
      console.error("Error creating todo:", error);
    }
  };

  // Function to delete a todo (DELETE)
  const deleteTodo = async (id) => {
    try {
      await axios.delete(`${API_BASE}/todos/${id}`);
      fetchTodos(); // Re-fetch the list after deletion
    } catch (error) {
      console.error("Error deleting todo:", error);
    }
  };

  // useEffect hook runs fetchTodos when the component first loads
  useEffect(() => {
    fetchTodos();
  }, []);

  // The JSX that renders the component
  return (
    <div className="App">
      <h1>My Todo List</h1>
      <div>
        {/* Input for new task */}
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add a new task..."
        />
        <button onClick={createTodo}>Add Todo</button>
      </div>
      <ul>
        {/* Map over the todos state array and render each item */}
        {todos.map(todo => (
          <li key={todo.id}>
            {todo.task}
            {/* Delete button that calls deleteTodo with the todo's id */}
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;