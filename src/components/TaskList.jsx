import TaskCard from './TaskCard';

export default function TaskList({ tasks, onDelete, onToggle }) {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-12 bg-gray-50 rounded-lg">
        <p className="text-gray-500 text-lg">
          ✨ No tasks yet. Create one to get started!
        </p>
      </div>
    );
  }

  const completedCount = tasks.filter(
    t => t.completed
  ).length;

  return (
    <div>
      <div className="mb-4 p-4 bg-blue-50 rounded-lg">
        <p className="text-sm text-gray-700">
          Progress:
          <span className="font-bold text-blue-600">
            {" "}
            {completedCount}/{tasks.length}
          </span>{" "}
          tasks completed
        </p>

        <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
          <div
            className="bg-green-500 h-2 rounded-full transition-all"
            style={{
              width: `${(completedCount / tasks.length) * 100}%`
            }}
          />
        </div>
      </div>

      <div className="space-y-4">
        {tasks.map(task => (
          <TaskCard
            key={task._id}
            task={task}
            onDelete={onDelete}
            onToggle={onToggle}
          />
        ))}
      </div>
    </div>
  );
}