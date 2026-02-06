import EditTask from "./EditTask";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const AllTasks = ({ tasks, setTasks }) => {
  const [editId, setEditId] = useState(null);
  const navigate = useNavigate();

  const handleDelete = (id) => setTasks(tasks.filter((task) => task.id !== id));
  const handleSave = (id, updatedTask) => {
    setTasks(tasks.map((t) => (t.id === id ? updatedTask : t)));
    setEditId(null);
  };

  return (
    <div
      className="justify-center p-8 max-w-7xl mx-auto rounded-2xl shadow mt-10
                    bg-gradient-to-b from-purple-200 to-white border-2 border-purple-300"
    >
      <h2 className="text-3xl font-bold mb-6 text-purple-700">All Tasks</h2>

      {tasks.length === 0 && (
        <p className="text-purple-900">No tasks added yet.</p>
      )}

      <ul className="space-y-4">
        {tasks.map((task) => (
          <li
            key={task.id}
            className="border p-4 rounded-2xl shadow hover:bg-gray-50 
                       border-purple-300 transition-all duration-300 hover:border-purple-500"
          >
            {editId === task.id ? (
              <EditTask
                task={task}
                onSave={handleSave}
                onCancel={() => setEditId(null)}
              />
            ) : (
              <div className="flex justify-between items-center">
                <div
                  className="cursor-pointer"
                  onClick={() => navigate(`/tasks/${task.id}`)}
                >
                  <h3 className="font-semibold text-lg text-purple-800">
                    {task.title}
                  </h3>
                </div>

                <div className="flex gap-2 items-center">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setEditId(task.id);
                    }}
                    className="p-2 hover:bg-purple-100 rounded-lg transition-colors"
                    title="Edit task"
                  >
                    <svg
                      className="w-5 h-5 text-purple-700"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                      />
                    </svg>
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(task.id);
                    }}
                    className="p-2 hover:bg-red-100 rounded-lg transition-colors"
                    title="Delete task"
                  >
                    <svg
                      className="w-5 h-5 text-red-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AllTasks;
