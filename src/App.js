import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API = 'http://localhost:8080/api/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [filter, setFilter] = useState('ALL');

  useEffect(() => { fetchTasks(); }, []);

  const fetchTasks = async () => {
    const res = await axios.get(API);
    setTasks(res.data);
  };

  const createTask = async () => {
    if (!title) return;
    await axios.post(API, { title, description });
    setTitle('');
    setDescription('');
    fetchTasks();
  };

  const toggleComplete = async (task) => {
    await axios.put(`${API}/${task.id}`, {
      ...task,
      completed: !task.completed,
      status: !task.completed ? 'DONE' : 'TODO'
    });
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchTasks();
  };

  const filtered = tasks.filter(t =>
    filter === 'ALL' ? true : t.status === filter
  );

  return (
    <div style={{ maxWidth: 600, margin: '40px auto', fontFamily: 'Arial' }}>
      <h1>Task Manager</h1>

      <div style={{ marginBottom: 20 }}>
        <input
          placeholder="Task title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          style={{ width: '100%', padding: 8, marginBottom: 8, boxSizing: 'border-box' }}
        />
        <input
          placeholder="Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
          style={{ width: '100%', padding: 8, marginBottom: 8, boxSizing: 'border-box' }}
        />
        <button onClick={createTask} style={{ padding: '8px 20px', background: '#4CAF50', color: 'white', border: 'none', cursor: 'pointer' }}>
          Add Task
        </button>
      </div>

      <div style={{ marginBottom: 16 }}>
        {['ALL', 'TODO', 'DONE'].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            style={{ marginRight: 8, padding: '6px 14px', background: filter === f ? '#333' : '#eee', color: filter === f ? 'white' : 'black', border: 'none', cursor: 'pointer' }}>
            {f}
          </button>
        ))}
      </div>

      {filtered.map(task => (
        <div key={task.id} style={{ border: '1px solid #ddd', padding: 12, marginBottom: 8, borderRadius: 6, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontWeight: 'bold', textDecoration: task.completed ? 'line-through' : 'none' }}>{task.title}</div>
            <div style={{ color: '#666', fontSize: 13 }}>{task.description}</div>
            <span style={{ fontSize: 12, background: task.status === 'DONE' ? '#4CAF50' : '#FF9800', color: 'white', padding: '2px 8px', borderRadius: 4 }}>{task.status}</span>
          </div>
          <div>
            <button onClick={() => toggleComplete(task)} style={{ marginRight: 8, padding: '6px 12px', cursor: 'pointer' }}>
              {task.completed ? 'Undo' : 'Done'}
            </button>
            <button onClick={() => deleteTask(task.id)} style={{ padding: '6px 12px', background: '#f44336', color: 'white', border: 'none', cursor: 'pointer' }}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;