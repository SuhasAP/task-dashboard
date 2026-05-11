export default function TaskCard({ task, onDelete, onToggle }) {
  return (
    <div
      className={`p-4 border-l-4 rounded-lg shadow-md transition ${
        task.completed
          ? "bg-green-50 border-green-500"
          : "bg-white border-blue-500"
      }`}
    >
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <h3
            className={`text-lg font-semibold ${
              task.completed
                ? "line-through text-gray-400"
                : "text-gray-800"
            }`}
          >
            {task.title}
          </h3>

          <p className="text-gray-600 text-sm mt-2">
            {task.description}
          </p>

          <span
            className={`inline-block mt-3 px-3 py-1 rounded-full text-xs font-semibold ${
              task.priority === "high"
                ? "bg-red-100 text-red-700"
                : task.priority === "medium"
                ? "bg-yellow-100 text-yellow-700"
                : "bg-green-100 text-green-700"
            }`}
          >
            {task.priority.toUpperCase()}
          </span>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onToggle(task._id)}
            className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition text-sm"
          >
            {task.completed ? "Undo" : "Done"}
          </button>

          <button
            onClick={() => onDelete(task._id)}
            className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition text-sm"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}