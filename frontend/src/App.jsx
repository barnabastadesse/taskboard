import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://localhost:8080/api/tasks')
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        console.log("Data received from backend:", data); // This will print in the browser console
        setTasks(data);
      })
      .catch(error => {
        console.error("Fetch error:", error);
        setError(error.message);
      });
  }, []);

  return (
    <div className="app-container">
      <h1>Task Board</h1>

      {error && <p style={{color: 'red'}}>Error: {error}</p>}

      <div className="task-list">
        {tasks.length === 0 ? (
          <p>No tasks yet! Create one in the backend.</p>
        ) : (
          tasks.map(task => (
            <div key={task.id} className="task-item">
              <h3>{task.title}</h3>
              <p>{task.description}</p>
              <span className={`status ${task.status}`}>{task.status}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;