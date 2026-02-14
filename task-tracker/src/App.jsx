import { useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [taskText, setTaskText] = useState("");
  const [status, setStatus] = useState("Pending");
  const [filter, setFilter] = useState("All");

  // Add Task
  const addTask = () => {
    if (taskText.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: taskText,
      status: status,
    };

    setTasks([...tasks, newTask]);
    setTaskText("");
    setStatus("Pending");
  };
    

  // Delete Task
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };  
  
  // Filtered Tasks
  const filteredTasks =
    filter === "All"
      ? tasks
      : tasks.filter((task) => task.status === filter);

  return (
    <div className="app">
      <h1 className="title">Task Tracker</h1>

      {/* Add Task */}
      <div className="task-input">
        <input 
          type="text"
          placeholder="Enter task..."
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
          className="task-text"
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="options"
        >
          <option>Pending</option>
          <option>In Progress</option>
          <option>Done</option>
        </select>

        <button onClick={addTask}>Add</button>
      </div>

      {/* Buttons */}
      <div className="filters">
        <button onClick={() => setFilter("All")}>All</button>
        <button onClick={() => setFilter("Pending")}>Pending</button>
        <button onClick={() => setFilter("In Progress")}>In Progress</button>
        <button onClick={() => setFilter("Done")}>Done</button>
      </div>

      {/*  List */}
    <ul>
     {filteredTasks.map((task) => (
      <li key={task.id} className={task.status.toLowerCase().replace(" ", "-")}>
      <span>{task.text}</span>
      <span className="badge">{task.status}</span>
      <button className="delete-btn" onClick={() => deleteTask(task.id)}>Delete</button>
     </li>
       ))}
    </ul>

    </div>
  );
}

export default App;
