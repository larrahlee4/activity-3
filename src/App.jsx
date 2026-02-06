import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import AddTask from "./components/AddTask";
import AllTasks from "./pages/AllTasks";
import TaskDetails from "./pages/TaskDetails";

function App() {
  const [tasks, setTasks] = useState([]);

  return (
    <div className="min-h-screen bg-[#f5efe6]">
      <Header />

      <Routes>
        <Route
          path="/"
          element={<AddTask tasks={tasks} setTasks={setTasks} />}
        />
        <Route
          path="/tasks"
          element={<AllTasks tasks={tasks} setTasks={setTasks} />}
        />
        <Route path="/tasks/:id" element={<TaskDetails tasks={tasks} />} />
      </Routes>
    </div>
  );
}

export default App;
