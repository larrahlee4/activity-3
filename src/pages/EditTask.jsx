import { useState } from "react";

const EditTask = ({ task, onSave, onCancel }) => {
  const [title, setTitle] = useState(task.title);
  const [date, setDate] = useState(task.date);
  const [description, setDescription] = useState(task.description);

  return (
    <div className="space-y-3 bg-gradient-to-b from-purple-100 to-white p-4 rounded-2xl border-2 border-purple-300">
      <input
        className="border border-purple-300 px-3 py-1 w-full rounded"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="date"
        className="border border-purple-300 px-3 py-1 w-full rounded"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <textarea
        className="border border-purple-300 px-3 py-1 w-full rounded"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <div className="flex gap-2">
        <button
          onClick={() => onSave(task.id, { ...task, title, date, description })}
          className="bg-purple-600 text-white px-4 py-1 rounded hover:bg-purple-700 transition-colors"
        >
          Save
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onCancel();
          }}
          className="bg-gray-400 px-4 py-1 rounded hover:bg-gray-500 transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default EditTask;
