import { Route, Routes } from "react-router-dom";
import './App.css';
import Tasks from "./Tasks";
import MainFormTask from "./TASK/MainFormTask";
import MainFormUser from "./USER/MainFormUser";

function App() {
  return (
    <div className="app">
      <h1>📝 React Task Evaluator</h1>
      
      <button>
        <a href="/">Home</a>
      </button>
      <button>
        <a href="/MainFormTask">Task Management</a>
      </button>
      <button>
        <a href="/MainFormUser">User Management</a>
      </button>

      <Routes>
        <Route path="/" element={<Tasks />} />
        <Route path="/MainFormTask" element={<MainFormTask />} />
        <Route path="/MainFormUser" element={<MainFormUser />} />
      </Routes>
    </div>
  );
}

export default App
