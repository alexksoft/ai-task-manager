import React, { useState, useEffect } from 'react';
import { auth, tasks, ai } from './api';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [taskList, setTaskList] = useState([]);
  const [taskForm, setTaskForm] = useState({ title: '', description: '', dueDate: '', status: 'PENDING' });
  const [editingId, setEditingId] = useState(null);
  const [aiQuery, setAiQuery] = useState('');
  const [aiResponse, setAiResponse] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setUser({ token });
      loadTasks();
    }
  }, []);

  const loadTasks = async () => {
    try {
      const res = await tasks.getAll();
      setTaskList(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    try {
      const res = isLogin 
        ? await auth.login(formData)
        : await auth.register(formData);
      localStorage.setItem('token', res.data.token);
      setUser(res.data);
      loadTasks();
    } catch (err) {
      alert(err.response?.data?.error || 'Authentication failed');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setTaskList([]);
  };

  const handleTaskSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await tasks.update(editingId, taskForm);
      } else {
        await tasks.create(taskForm);
      }
      setTaskForm({ title: '', description: '', dueDate: '', status: 'PENDING' });
      setEditingId(null);
      loadTasks();
    } catch (err) {
      alert('Task operation failed');
    }
  };

  const handleEdit = (task) => {
    setTaskForm(task);
    setEditingId(task.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this task?')) {
      await tasks.delete(id);
      loadTasks();
    }
  };

  const handleAIQuery = async () => {
    try {
      const res = await ai.query(aiQuery);
      setAiResponse(res.data.response);
    } catch (err) {
      setAiResponse('AI service unavailable');
    }
  };

  if (!user) {
    return (
      <div className="auth-container">
        <div className="auth-box">
          <h2>{isLogin ? 'Login' : 'Register'}</h2>
          <form onSubmit={handleAuth}>
            {!isLogin && (
              <input
                type="text"
                placeholder="Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            )}
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
            />
            <button type="submit">{isLogin ? 'Login' : 'Register'}</button>
          </form>
          <p onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? 'Need an account? Register' : 'Have an account? Login'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <header>
        <h1>🤖 AI Task Manager</h1>
        <button onClick={handleLogout}>Logout</button>
      </header>

      <div className="main-content">
        <div className="task-section">
          <h2>Tasks</h2>
          <form onSubmit={handleTaskSubmit} className="task-form">
            <input
              type="text"
              placeholder="Title"
              value={taskForm.title}
              onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Description"
              value={taskForm.description}
              onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })}
            />
            <input
              type="date"
              value={taskForm.dueDate}
              onChange={(e) => setTaskForm({ ...taskForm, dueDate: e.target.value })}
              required
            />
            <select
              value={taskForm.status}
              onChange={(e) => setTaskForm({ ...taskForm, status: e.target.value })}
            >
              <option value="PENDING">Pending</option>
              <option value="COMPLETED">Completed</option>
            </select>
            <button type="submit">{editingId ? 'Update' : 'Add'} Task</button>
            {editingId && <button type="button" onClick={() => { setEditingId(null); setTaskForm({ title: '', description: '', dueDate: '', status: 'PENDING' }); }}>Cancel</button>}
          </form>

          <div className="task-list">
            {taskList.map((task) => (
              <div key={task.id} className="task-card">
                <h3>{task.title}</h3>
                <p>{task.description}</p>
                <p>Due: {task.dueDate}</p>
                <p className={`status ${task.status.toLowerCase()}`}>{task.status}</p>
                <div className="task-actions">
                  <button onClick={() => handleEdit(task)}>Edit</button>
                  <button onClick={() => handleDelete(task.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="ai-section">
          <h2>🤖 AI Assistant</h2>
          <div className="ai-suggestions">
            <button onClick={() => setAiQuery('Show tasks due tomorrow')}>Tasks due tomorrow</button>
            <button onClick={() => setAiQuery('How many tasks are overdue?')}>Overdue tasks</button>
            <button onClick={() => setAiQuery('What is my completion rate?')}>Completion rate</button>
          </div>
          <div className="ai-query">
            <input
              type="text"
              placeholder="Ask AI about your tasks..."
              value={aiQuery}
              onChange={(e) => setAiQuery(e.target.value)}
            />
            <button onClick={handleAIQuery}>Ask</button>
          </div>
          {aiResponse && (
            <div className="ai-response">
              <p>{aiResponse}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
