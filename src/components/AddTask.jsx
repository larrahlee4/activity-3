import { useState } from "react";

const AddTask = ({ tasks, setTasks }) => {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");

  const handleAddTask = () => {
    if (!title || !date || !description) return;

    setTasks([
      ...tasks,
      {
        id: Date.now().toString(),
        title,
        date,
        description,
      },
    ]);

    setTitle("");
    setDate("");
    setDescription("");
  };

  return (
    <div className="flex justify-center mt-10">
      <div
        className="w-full max-w-4xl p-10 rounded-2xl shadow 
                    bg-gradient-to-b from-purple-200 to-white border-2 border-purple-300 flex flex-col items-center"
      >
        <h2 className="text-4xl font-bold mb-6 text-purple-700 text-center">
          Add New Task
        </h2>

        
        <div className="flex flex-col gap-6 w-full">
          <input
            type="text"
            placeholder="Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border px-6 py-3 rounded-2xl text-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
          />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="border px-6 py-3 rounded-2xl text-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
          />

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border px-6 py-3 rounded-2xl text-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
        </div>

        <button
          onClick={handleAddTask}
          className="mt-6 bg-purple-600 text-white px-8 py-3 rounded-2xl hover:bg-purple-700 transition-colors text-lg w-full"
        >
          Add Task
        </button>
      </div>
    </div>
  );
};

export default AddTask;
