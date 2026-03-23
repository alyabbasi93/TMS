import React, { useState } from 'react';
import { Task, TaskStatus, TaskCategory } from '../types';
import { Plus, MoreVertical, Trash2, Edit2 } from 'lucide-react';

interface TaskBoardProps {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
}

export function TaskBoard({ tasks, setTasks }: TaskBoardProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [newTask, setNewTask] = useState<Partial<Task>>({
    title: '',
    description: '',
    status: 'todo',
    category: 'App Dev'
  });

  const handleAddTask = () => {
    if (!newTask.title) return;
    
    const task: Task = {
      id: Math.random().toString(36).substr(2, 9),
      title: newTask.title,
      description: newTask.description || '',
      status: newTask.status as TaskStatus || 'todo',
      category: newTask.category as TaskCategory || 'App Dev',
      createdAt: Date.now()
    };
    
    setTasks([...tasks, task]);
    setIsAdding(false);
    setNewTask({ title: '', description: '', status: 'todo', category: 'App Dev' });
  };

  const updateTaskStatus = (id: string, newStatus: TaskStatus) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status: newStatus } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const columns: { id: TaskStatus; title: string }[] = [
    { id: 'todo', title: 'To Do' },
    { id: 'in-progress', title: 'In Progress' },
    { id: 'done', title: 'Done' }
  ];

  const getCategoryColor = (category: TaskCategory) => {
    switch (category) {
      case 'App Dev': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'Web Dev': return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
      case 'AI Video': return 'bg-purple-500/10 text-purple-500 border-purple-500/20';
      case 'Marketing': return 'bg-orange-500/10 text-orange-500 border-orange-500/20';
      default: return 'bg-zinc-500/10 text-zinc-500 border-zinc-500/20';
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-zinc-900">Task Tracker</h2>
          <p className="text-zinc-500">Manage your development and marketing tasks.</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors shadow-sm font-medium"
        >
          <Plus size={20} />
          New Task
        </button>
      </div>

      {isAdding && (
        <div className="mb-8 bg-white p-6 rounded-2xl shadow-sm border border-zinc-200">
          <h3 className="text-lg font-semibold mb-4">Create New Task</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input 
              type="text" 
              placeholder="Task Title" 
              className="w-full p-3 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
              value={newTask.title}
              onChange={e => setNewTask({...newTask, title: e.target.value})}
            />
            <select 
              className="w-full p-3 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
              value={newTask.category}
              onChange={e => setNewTask({...newTask, category: e.target.value as TaskCategory})}
            >
              <option value="App Dev">App Development</option>
              <option value="Web Dev">Web Development</option>
              <option value="AI Video">AI Video Production</option>
              <option value="Marketing">Marketing & Sales</option>
              <option value="Other">Other</option>
            </select>
            <textarea 
              placeholder="Description (optional)" 
              className="w-full p-3 border border-zinc-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none md:col-span-2"
              rows={3}
              value={newTask.description}
              onChange={e => setNewTask({...newTask, description: e.target.value})}
            />
          </div>
          <div className="flex justify-end gap-3">
            <button 
              onClick={() => setIsAdding(false)}
              className="px-4 py-2 text-zinc-600 hover:bg-zinc-100 rounded-lg font-medium transition-colors"
            >
              Cancel
            </button>
            <button 
              onClick={handleAddTask}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors"
            >
              Save Task
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
        {columns.map(column => (
          <div key={column.id} className="flex flex-col bg-zinc-50 rounded-2xl p-4 border border-zinc-200">
            <div className="flex items-center justify-between mb-4 px-2">
              <h3 className="font-semibold text-zinc-700">{column.title}</h3>
              <span className="bg-zinc-200 text-zinc-600 text-xs font-bold px-2.5 py-1 rounded-full">
                {tasks.filter(t => t.status === column.id).length}
              </span>
            </div>
            
            <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
              {tasks.filter(t => t.status === column.id).map(task => (
                <div key={task.id} className="bg-white p-4 rounded-xl shadow-sm border border-zinc-200 group hover:border-indigo-300 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-md border ${getCategoryColor(task.category)}`}>
                      {task.category}
                    </span>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => deleteTask(task.id)} className="p-1 text-zinc-400 hover:text-red-500 rounded">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  <h4 className="font-medium text-zinc-900 mb-1">{task.title}</h4>
                  {task.description && (
                    <p className="text-sm text-zinc-500 line-clamp-2 mb-4">{task.description}</p>
                  )}
                  
                  <div className="mt-4 pt-4 border-t border-zinc-100 flex justify-between items-center">
                    <span className="text-xs text-zinc-400">
                      {new Date(task.createdAt).toLocaleDateString()}
                    </span>
                    <select 
                      className="text-xs bg-zinc-50 border border-zinc-200 rounded-md px-2 py-1 outline-none focus:border-indigo-500 text-zinc-700 font-medium"
                      value={task.status}
                      onChange={(e) => updateTaskStatus(task.id, e.target.value as TaskStatus)}
                    >
                      <option value="todo">To Do</option>
                      <option value="in-progress">In Progress</option>
                      <option value="done">Done</option>
                    </select>
                  </div>
                </div>
              ))}
              
              {tasks.filter(t => t.status === column.id).length === 0 && (
                <div className="h-24 border-2 border-dashed border-zinc-200 rounded-xl flex items-center justify-center text-zinc-400 text-sm font-medium">
                  No tasks
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
