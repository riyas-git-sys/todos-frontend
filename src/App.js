import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { 
  Plus, Trash2, Edit, Check, Clock, Flag, 
  Calendar, Search, BarChart3, X 
} from 'lucide-react';
import './App.css';

const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:8000";

function App() {
  const [todos, setTodos] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [newPriority, setNewPriority] = useState(1);
  const [newDueDate, setNewDueDate] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editTask, setEditTask] = useState('');
  const [editPriority, setEditPriority] = useState(1);
  const [editDueDate, setEditDueDate] = useState('');
  const [filter, setFilter] = useState('all'); // all, active, completed
  const [searchQuery, setSearchQuery] = useState('');
  const [stats, setStats] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // Fetch todos
  const fetchTodos = useCallback(async () => {
    try {
      setIsLoading(true);
      let url = `${API_BASE}/todos`;
      if (filter === 'completed') url += '?completed=true';
      if (filter === 'active') url += '?completed=false';
      
      const response = await axios.get(url);
      setTodos(response.data);
    } catch (error) {
      console.error("Error fetching todos:", error);
    } finally {
      setIsLoading(false);
    }
  }, [filter]);

  // Fetch stats
  const fetchStats = useCallback(async () => {
    try {
      const response = await axios.get(`${API_BASE}/stats`);
      setStats(response.data);
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  }, []);

  // Create todo
  const createTodo = async () => {
    if (!newTask.trim()) return;
    
    try {
      const todoData = {
        task: newTask,
        priority: parseInt(newPriority),
        due_date: newDueDate ? new Date(newDueDate).toISOString() : null
      };
      
      await axios.post(`${API_BASE}/todos`, todoData);
      setNewTask('');
      setNewPriority(1);
      setNewDueDate('');
      fetchTodos();
      fetchStats();
    } catch (error) {
      console.error("Error creating todo:", error);
    }
  };

  // Update todo
  const updateTodo = async (id, updates) => {
    try {
      await axios.put(`${API_BASE}/todos/${id}`, updates);
      setEditingId(null);
      fetchTodos();
      fetchStats();
    } catch (error) {
      console.error("Error updating todo:", error);
    }
  };

  // Toggle completion status
  const toggleComplete = async (todo) => {
    await updateTodo(todo.id, { completed: !todo.completed });
  };

  // Delete todo
  const deleteTodo = async (id) => {
    try {
      await axios.delete(`${API_BASE}/todos/${id}`);
      fetchTodos();
      fetchStats();
    } catch (error) {
      console.error("Error deleting todo:", error);
    }
  };

  // Start editing
  const startEditing = (todo) => {
    setEditingId(todo.id);
    setEditTask(todo.task);
    setEditPriority(todo.priority);
    setEditDueDate(todo.due_date ? todo.due_date.slice(0, 16) : '');
  };

  // Cancel editing
  const cancelEditing = () => {
    setEditingId(null);
  };

  // Save editing
  const saveEditing = () => {
    const updates = {
      task: editTask,
      priority: parseInt(editPriority),
      due_date: editDueDate ? new Date(editDueDate).toISOString() : null
    };
    updateTodo(editingId, updates);
  };

  // Search todos
  const searchTodos = async () => {
    if (!searchQuery.trim()) {
      fetchTodos();
      return;
    }
    
    try {
      const response = await axios.get(`${API_BASE}/todos/search/${encodeURIComponent(searchQuery)}`);
      setTodos(response.data);
    } catch (error) {
      console.error("Error searching todos:", error);
    }
  };

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return 'No due date';
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  // Priority colors
  const priorityColors = {
    1: 'priority-low',
    2: 'priority-medium',
    3: 'priority-medium',
    4: 'priority-high',
    5: 'priority-critical'
  };

  // Use effect to fetch todos and stats on component mount and when filter changes
  useEffect(() => {
    fetchTodos();
    fetchStats();
  }, [filter, fetchTodos, fetchStats]);

  return (
    <div className="App">
      <header className="app-header">
        <h1>My Todo List</h1>
        <p>Stay organized and productive</p>
      </header>

      <div className="stats-container">
        <div className="stat-card">
          <BarChart3 size={24} />
          <div className="stat-content">
            <span className="stat-number">{stats.total || 0}</span>
            <span className="stat-label">Total Tasks</span>
          </div>
        </div>
        <div className="stat-card">
          <Check size={24} />
          <div className="stat-content">
            <span className="stat-number">{stats.completed || 0}</span>
            <span className="stat-label">Completed</span>
          </div>
        </div>
        <div className="stat-card">
          <Clock size={24} />
          <div className="stat-content">
            <span className="stat-number">{stats.pending || 0}</span>
            <span className="stat-label">Pending</span>
          </div>
        </div>
        <div className="stat-card">
          <Flag size={24} />
          <div className="stat-content">
            <span className="stat-number">{stats.high_priority || 0}</span>
            <span className="stat-label">High Priority</span>
          </div>
        </div>
      </div>

      <div className="controls-container">
        <div className="filters">
          <button 
            className={filter === 'all' ? 'filter-btn active' : 'filter-btn'} 
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button 
            className={filter === 'active' ? 'filter-btn active' : 'filter-btn'} 
            onClick={() => setFilter('active')}
          >
            Active
          </button>
          <button 
            className={filter === 'completed' ? 'filter-btn active' : 'filter-btn'} 
            onClick={() => setFilter('completed')}
          >
            Completed
          </button>
        </div>

        <div className="search-box">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tasks..."
          />
          <button onClick={searchTodos}>
            <Search size={18} />
          </button>
        </div>
      </div>

      <div className="add-todo-container">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add a new task..."
          onKeyPress={(e) => e.key === 'Enter' && createTodo()}
        />
        <select 
          value={newPriority} 
          onChange={(e) => setNewPriority(e.target.value)}
        >
          <option value="1">Low Priority</option>
          <option value="2">Medium Priority</option>
          <option value="3">Important</option>
          <option value="4">High Priority</option>
          <option value="5">Critical</option>
        </select>
        <input
          type="datetime-local"
          value={newDueDate}
          onChange={(e) => setNewDueDate(e.target.value)}
        />
        <button onClick={createTodo} className="add-btn">
          <Plus size={18} /> Add
        </button>
      </div>

      <div className="todos-container">
        {isLoading ? (
          <div className="loading">Loading...</div>
        ) : todos.length === 0 ? (
          <div className="empty-state">
            <p>No tasks found. Add a new task to get started!</p>
          </div>
        ) : (
          todos.map(todo => (
            <div 
              key={todo.id} 
              className={`todo-item ${todo.completed ? 'completed' : ''} ${priorityColors[todo.priority]}`}
            >
              {editingId === todo.id ? (
                <div className="edit-mode">
                  <input
                    type="text"
                    value={editTask}
                    onChange={(e) => setEditTask(e.target.value)}
                    className="edit-input"
                  />
                  <select 
                    value={editPriority} 
                    onChange={(e) => setEditPriority(e.target.value)}
                    className="priority-select"
                  >
                    <option value="1">Low</option>
                    <option value="2">Medium</option>
                    <option value="3">Important</option>
                    <option value="4">High</option>
                    <option value="5">Critical</option>
                  </select>
                  <input
                    type="datetime-local"
                    value={editDueDate}
                    onChange={(e) => setEditDueDate(e.target.value)}
                    className="date-input"
                  />
                  <div className="edit-actions">
                    <button onClick={saveEditing} className="save-btn">
                      <Check size={16} />
                    </button>
                    <button onClick={cancelEditing} className="cancel-btn">
                      <X size={16} />
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="todo-content">
                    <div 
                      className="checkbox"
                      onClick={() => toggleComplete(todo)}
                    >
                      {todo.completed && <Check size={14} />}
                    </div>
                    <div className="task-details">
                      <span className="task-text">{todo.task}</span>
                      <div className="task-meta">
                        <span className={`priority-badge ${priorityColors[todo.priority]}`}>
                          <Flag size={12} /> Priority {todo.priority}
                        </span>
                        <span className="due-date">
                          <Calendar size={12} /> {formatDate(todo.due_date)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="todo-actions">
                    <button 
                      onClick={() => startEditing(todo)}
                      className="action-btn edit-btn"
                    >
                      <Edit size={16} />
                    </button>
                    <button 
                      onClick={() => deleteTodo(todo.id)}
                      className="action-btn delete-btn"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;