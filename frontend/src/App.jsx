import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const fetchTasks = () => {
    fetch('http://localhost:8080/api/tasks')
      .then(response => response.json())
      .then(data => setTasks(data))
      .catch(error => console.error("Error:", error));
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    fetch('http://localhost:8080/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description })
    })
      .then(() => {
        setTitle('');
        setDescription('');
        fetchTasks();
      });
  };

  const deleteTask = (id) => {
    fetch(`http://localhost:8080/api/tasks/${id}`, { method: 'DELETE' })
      .then(() => fetchTasks());
  };

  const updateStatus = (id, newStatus, task) => {
    // We send the whole task back, but change the status
    const updatedTask = { ...task, status: newStatus };

    fetch(`http://localhost:8080/api/tasks/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedTask)
    }).then(() => fetchTasks());
  };

  return (
    <div className="app-container">
      <h1>Task Board</h1>

      <form onSubmit={handleSubmit} className="task-form">
        <input
          type="text" placeholder="Task Title"
          value={title} onChange={(e) => setTitle(e.target.value)} required
        />
        <input
          type="text" placeholder="Description"
          value={description} onChange={(e) => setDescription(e.target.value)}
        />
        <button type="submit">Add Task</button>
      </form>

      <div className="task-list">
        {tasks.length === 0 ? (
          <p>No tasks yet! Create one above.</p>
        ) : (
          tasks.map(task => (
            <div key={task.id} className="task-item">
              <div className="task-header">
                <h3>{task.title}</h3>
                <button onClick={() => deleteTask(task.id)} className="delete-btn">Delete</button>
              </div>
              <p>{task.description}</p>

              <div className="task-footer">
                <select
                  value={task.status}
                  onChange={(e) => updateStatus(task.id, e.target.value, task)}
                  className={`status-dropdown ${task.status}`}
                >
                  <option value="TODO">TODO</option>
                  <option value="IN_PROGRESS">IN_PROGRESS</option>
                  <option value="DONE">DONE</option>
                </select>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;