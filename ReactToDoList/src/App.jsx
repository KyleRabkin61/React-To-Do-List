import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  function createTask(e) {
    e.preventDefault();

    if (task.trim() === "") {
      return;
    }

    console.log({ task });
    const updatedTasks = [...tasks, task];

    console.log(updatedTasks);
    setTasks(updatedTasks);
    setTask("");
  }

  function removeTask(indexToRemove) {
    const updatedTasks = tasks.filter((oneTask, index) => {
      return index !== indexToRemove;
    });

    setTasks(updatedTasks);
  }

  return (
    <>
      <div className="container">
        <h1>Task Manager</h1>
        <div className="task-manager">
          <div className="task-form-row">
            <form onSubmit={createTask} className="task-form">
              <input
                type="text"
                placeholder="Type in a trask..."
                className="task-input"
                value={task}
                onChange={(e) => setTask(e.target.value)}
              />
              <button className="task-button">Enter</button>
            </form>
          </div>
          <div className="tasks">
            {tasks.map((oneTask, index) => (
              <div className="task" key={index}>
                {index + 1}. {oneTask}
                <button className="remove" onClick={() => removeTask(index)}>
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
