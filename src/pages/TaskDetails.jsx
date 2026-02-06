import { useParams, useNavigate } from "react-router-dom";

const TaskDetails = ({ tasks }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const task = tasks.find((t) => t.id === id);

  if (!task) return <p className="p-8">Task not found.</p>;

  return (
    <div className="p-8 max-w-7xl mx-auto bg-gradient-to-b from-purple-100 to-white border-2 border-purple-300 rounded-2xl mt-10 shadow flex flex-col items-center justify-center">
      <h2 className="text-3xl font-bold mb-6 text-center text-purple-900">
        Task Details
      </h2>

      <div className="w-full max-w-6xl p-6 border-2 border-purple-300 rounded-2xl bg-white">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-semibold">{task.title}</h3>
          <p className="text-gray-500 ml-4">Due Date: {task.date}</p>
        </div>

        <p className="text-l leading-relaxed">{task.description}</p>
      </div>
    </div>
  );
};

export default TaskDetails;
