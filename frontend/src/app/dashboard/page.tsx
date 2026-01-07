'use client';
import React, { useState, useEffect } from 'react';

interface Task {
  id: number;
  title: string;
  status: string;
  priority: string;
}

export default function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', priority: 'Medium' });
  const [currentTask, setCurrentTask] = useState<Task | null>(null);

  const API_URL = "http://127.0.0.1:8000/tasks";

  // 1. Fetch Tasks (Fixed with Array Check)
  const fetchTasks = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setTasks(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to load missions", err);
      setTasks([]);
    }
  };

  useEffect(() => { fetchTasks(); }, []);

  // 2. Add Task (Fixed URL formatting)
  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/?title=${encodeURIComponent(newTask.title)}&priority=${newTask.priority}`, {
        method: 'POST',
      });
      if (res.ok) {
        setNewTask({ title: '', priority: 'Medium' });
        setIsModalOpen(false);
        fetchTasks();
      }
    } catch (err) {
      console.error("Failed to add mission", err);
    }
  };

  // 3. Update Task (Fixed to prevent UI crash)
  const handleUpdateTask = async () => {
    if (!currentTask) return;
    try {
      const res = await fetch(`${API_URL}/${currentTask.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: currentTask.title,
          status: currentTask.status
        }),
      });
      if (res.ok) {
        setIsEditModalOpen(false);
        await fetchTasks(); // Refresh array from DB
      }
    } catch (err) {
      console.error("Update error:", err);
    }
  };

  // 4. Delete Task
  const deleteTask = async (id: number) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      setTasks(tasks.filter(t => t.id !== id));
    } catch (err) {
      console.error("Failed to abort mission", err);
    }
  };

  return (
    <main className="relative min-h-screen w-full bg-black text-white overflow-hidden font-sans">
      {/* Cinematic Background (FIXED THEME) */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=2000')] bg-cover bg-center opacity-20 mix-blend-screen" />
        <div className="absolute bottom-0 w-full h-full bg-[radial-gradient(circle_at_bottom,rgba(255,68,0,0.3)_0%,transparent_70%)] blur-[80px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto p-6">
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-center mb-12 border-b border-white/10 pb-6">
          <div>
            <h1 className="text-4xl font-black italic uppercase tracking-tighter">Mission Control</h1>
            <p className="text-orange-500 text-xs font-bold tracking-[0.3em] uppercase">Avengers Initiative Dashboard</p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="mt-4 md:mt-0 px-8 py-3 bg-orange-600 text-white font-black uppercase tracking-widest rounded shadow-[0_4px_0_rgb(120,40,0)] active:translate-y-1 active:shadow-none transition-all"
          >
            + New Mission
          </button>
        </header>

        {/* Tasks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Array.isArray(tasks) && tasks.length > 0 ? (
            tasks.map((task) => (
              <div key={task.id} className="relative border border-white/10 overflow-hidden group bg-zinc-900/40 backdrop-blur-md" style={{ clipPath: 'polygon(10% 0, 100% 0, 100% 85%, 90% 100%, 0 100%, 0 15%)' }}>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[10px] bg-orange-600/20 text-orange-500 px-2 py-1 rounded border border-orange-500/30 font-bold uppercase tracking-widest">
                      {task.priority}
                    </span>
                    <div className="flex gap-3">
                      <button onClick={() => { setCurrentTask(task); setIsEditModalOpen(true); }} className="text-[10px] font-bold text-blue-400 hover:text-blue-300 uppercase">Edit</button>
                      <button onClick={() => deleteTask(task.id)} className="text-gray-500 hover:text-red-500 transition-colors text-xl">✖</button>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-6 italic uppercase tracking-tight">{task.title}</h3>
                  <div className="flex justify-between items-center border-t border-white/5 pt-4">
                     <span className={`text-[10px] font-bold uppercase ${task.status === 'Completed' ? 'text-green-500' : 'text-gray-400'}`}>Status: {task.status}</span>
                     <button className="text-[10px] font-black uppercase text-orange-500 border-b border-orange-500/50">View Intel</button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-20 text-gray-500 italic uppercase tracking-widest">No Missions Deployed in Sector...</div>
          )}
        </div>
      </div>

      {/* ADD MISSION MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4">
          <div className="w-full max-w-md border border-orange-500/30 p-8 bg-zinc-900 shadow-[0_0_50px_rgba(234,88,12,0.2)]">
            <h2 className="text-2xl font-black uppercase italic mb-6 text-white tracking-widest">Deploy New Mission</h2>
            <form onSubmit={handleAddTask} className="space-y-4">
              <input 
                required 
                placeholder="Mission Objective"
                className="w-full bg-black border border-white/10 p-3 mt-1 focus:border-orange-500 outline-none text-white uppercase italic"
                value={newTask.title}
                onChange={(e) => setNewTask({...newTask, title: e.target.value})}
              />
              <select 
                className="w-full bg-black border border-white/10 p-3 mt-1 focus:border-orange-500 outline-none text-white"
                value={newTask.priority}
                onChange={(e) => setNewTask({...newTask, priority: e.target.value})}
              >
                <option value="Low">Low Priority</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-3 text-xs font-bold uppercase border border-white/10 hover:bg-white/5">Cancel</button>
                <button type="submit" className="flex-1 py-3 text-xs font-bold uppercase bg-orange-600 shadow-[0_4px_0_rgb(120,40,0)] active:translate-y-1">Deploy</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT MISSION MODAL */}
      {isEditModalOpen && currentTask && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4">
          <div className="w-full max-w-md border border-blue-500/30 p-8 bg-zinc-900 shadow-[0_0_50px_rgba(37,99,235,0.2)]">
            <h2 className="text-2xl font-black uppercase italic mb-6 text-blue-500 tracking-widest">Update Intel</h2>
            <div className="space-y-4">
              <input 
                className="w-full bg-black border border-white/10 p-3 mt-1 focus:border-blue-500 outline-none text-white uppercase italic"
                value={currentTask.title}
                onChange={(e) => setCurrentTask({...currentTask, title: e.target.value})}
              />
              <select 
                className="w-full bg-black border border-white/10 p-3 mt-1 focus:border-blue-500 outline-none text-white"
                value={currentTask.status}
                onChange={(e) => setCurrentTask({...currentTask, status: e.target.value})}
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
              <div className="flex gap-4 pt-4">
                <button onClick={() => setIsEditModalOpen(false)} className="flex-1 py-3 text-xs font-bold uppercase border border-white/10 hover:bg-white/5">Abort</button>
                <button onClick={handleUpdateTask} className="flex-1 py-3 text-xs font-bold uppercase bg-blue-600 shadow-[0_4px_0_rgb(30,64,175)] active:translate-y-1">Update</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}


