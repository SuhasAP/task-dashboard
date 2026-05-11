import { useState, useEffect } from 'react';
import axios from 'axios';

import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  const API_URL = 'http://localhost:5000/api/tasks';

  // Fetch tasks
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);

      const response = await axios.get(API_URL);

      setTasks(response.data);

    } catch (error) {
      console.error('Error fetching tasks:', error);

    } finally {
      setLoading(false);
    }
  };

  // Add task
  const handleAddTask = async (taskData) => {
    try {
      const response = await axios.post(API_URL, {
        ...taskData,
        completed: false
      });

      setTasks([response.data, ...tasks]);

    } catch (error) {
      console.error('Error adding task:', error);

      alert('Failed to add task');
    }
  };

  // Delete task
  const handleDeleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);

      setTasks(
        tasks.filter(task => task._id !== id)
      );

    } catch (error) {
      console.error('Error deleting task:', error);

      alert('Failed to delete task');
    }
  };

  // Toggle task completion
  const handleToggleTask = async (id) => {
    try {
      const task = tasks.find(
        t => t._id === id
      );

      const response = await axios.put(
        `${API_URL}/${id}`,
        {
          completed: !task.completed
        }
      );

      setTasks(
        tasks.map(t =>
          t._id === id ? response.data : t
        )
      );

    } catch (error) {
      console.error('Error updating task:', error);

      alert('Failed to update task');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4">
      <div className="max-w-3xl mx-auto">

        <h2 className="text-4xl font-bold text-gray-800 mb-8">
          My Tasks
        </h2>

        {loading && (
          <p className="text-center text-gray-600">
            Loading tasks...
          </p>
        )}

        {!loading && (
          <>
            <TaskForm onAdd={handleAddTask} />

            <TaskList
              tasks={tasks}
              onDelete={handleDeleteTask}
              onToggle={handleToggleTask}
            />
          </>
        )}

      </div>
    </div>
  );
}