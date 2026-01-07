'use client';

import { useState, useEffect } from 'react';
import { getAuthToken, removeAuthToken } from '../lib/auth';
import { getTasks, createTask, updateTask, deleteTask, completeTask } from '../lib/api';
import { Task } from '../lib/auth';
import Link from 'next/link';

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState({ title: '', description: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const token = getAuthToken();

  useEffect(() => {
    if (!token) {
      // Redirect to login if no token
      window.location.href = '/login';
      return;
    }

    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const tasksData = await getTasks(token!);
      setTasks(tasksData);
    } catch (err) {
      setError('Failed to load tasks');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.title.trim()) return;

    try {
      const createdTask = await createTask(token!, {
        title: newTask.title,
        description: newTask.description
      });
      setTasks([...tasks, createdTask]);
      setNewTask({ title: '', description: '' });
    } catch (err) {
      setError('Failed to create task');
      console.error(err);
    }
  };

  const handleToggleComplete = async (task: Task) => {
    try {
      const updatedTask = await completeTask(token!, task.id, !task.completed);
      setTasks(tasks.map(t => t.id === task.id ? updatedTask : t));
    } catch (err) {
      setError('Failed to update task');
      console.error(err);
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    try {
      await deleteTask(token!, taskId);
      setTasks(tasks.filter(task => task.id !== taskId));
    } catch (err) {
      setError('Failed to delete task');
      console.error(err);
    }
  };

  const handleLogout = () => {
    removeAuthToken();
    window.location.href = '/login';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-avengers-dark text-white flex items-center justify-center">
        <div className="text-2xl avengers-glow avengers-glow-gold">Loading tasks...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-avengers-dark text-white">
      <header className="bg-avengers-dark border-b border-avengers-red p-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold avengers-glow avengers-glow-gold">Avengers Todo</h1>
          <div className="flex items-center space-x-4">
            <button 
              onClick={handleLogout}
              className="px-4 py-2 bg-avengers-red hover:bg-avengers-orange rounded-md text-sm font-medium"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto p-4">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4 avengers-glow avengers-glow-red">Your Tasks</h2>
            
            <form onSubmit={handleCreateTask} className="mb-6">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newTask.title}
                  onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                  placeholder="Task title..."
                  className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-l-md focus:outline-none focus:ring-2 focus:ring-avengers-red"
                  required
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-avengers-red hover:bg-avengers-orange rounded-r-md font-medium"
                >
                  Add
                </button>
              </div>
              <textarea
                value={newTask.description}
                onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                placeholder="Task description (optional)"
                className="w-full mt-2 px-4 py-2 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-avengers-red"
              />
            </form>

            {error && (
              <div className="mb-4 p-3 bg-red-900 text-red-100 rounded-md">
                {error}
              </div>
            )}

            <div className="space-y-3">
              {tasks.length === 0 ? (
                <p className="text-gray-400 text-center py-8">No tasks yet. Create your first task above!</p>
              ) : (
                tasks.map((task) => (
                  <div 
                    key={task.id} 
                    className={`p-4 rounded-lg border ${
                      task.completed 
                        ? 'bg-gray-800 border-avengers-gold' 
                        : 'bg-gray-900 border-gray-700'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex items-start">
                        <input
                          type="checkbox"
                          checked={task.completed}
                          onChange={() => handleToggleComplete(task)}
                          className="mt-1 mr-3 h-5 w-5 text-avengers-red rounded focus:ring-avengers-red"
                        />
                        <div>
                          <h3 className={`text-lg font-medium ${
                            task.completed ? 'line-through text-gray-500' : 'text-white'
                          }`}>
                            {task.title}
                          </h3>
                          {task.description && (
                            <p className="text-gray-400 mt-1">{task.description}</p>
                          )}
                          {task.due_date && (
                            <p className="text-sm text-gray-500 mt-1">
                              Due: {new Date(task.due_date).toLocaleDateString()}
                            </p>
                          )}
                        </div>
                      </div>
                      <button
                        onClick={() => handleDeleteTask(task.id)}
                        className="text-red-500 hover:text-red-400"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}