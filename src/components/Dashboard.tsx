import React from 'react';
import { Task } from '../types';
import { Code, Video, Globe, TrendingUp, CheckCircle2, Clock } from 'lucide-react';

interface DashboardProps {
  tasks: Task[];
  setCurrentView: (view: any) => void;
}

export function Dashboard({ tasks, setCurrentView }: DashboardProps) {
  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.status === 'done').length,
    inProgress: tasks.filter(t => t.status === 'in-progress').length,
    todo: tasks.filter(t => t.status === 'todo').length,
  };

  const categoryCounts = {
    app: tasks.filter(t => t.category === 'App Dev').length,
    web: tasks.filter(t => t.category === 'Web Dev').length,
    video: tasks.filter(t => t.category === 'AI Video').length,
    marketing: tasks.filter(t => t.category === 'Marketing').length,
  };

  const recentTasks = [...tasks].sort((a, b) => b.createdAt - a.createdAt).slice(0, 4);

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-zinc-900 tracking-tight">Overview</h2>
        <p className="text-zinc-500 mt-1">Welcome back. Here's what's happening with your projects today.</p>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-3xl border border-zinc-200 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
              <CheckCircle2 size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-zinc-500">Total Tasks</p>
              <h3 className="text-2xl font-bold text-zinc-900">{stats.total}</h3>
            </div>
          </div>
          <div className="w-full bg-zinc-100 rounded-full h-1.5">
            <div 
              className="bg-indigo-600 h-1.5 rounded-full" 
              style={{ width: `${stats.total > 0 ? (stats.completed / stats.total) * 100 : 0}%` }}
            ></div>
          </div>
          <p className="text-xs text-zinc-500 mt-3">{stats.completed} completed</p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-zinc-200 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
              <Code size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-zinc-500">App Dev Tasks</p>
              <h3 className="text-2xl font-bold text-zinc-900">{categoryCounts.app}</h3>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-zinc-200 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
              <Video size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-zinc-500">AI Video Tasks</p>
              <h3 className="text-2xl font-bold text-zinc-900">{categoryCounts.video}</h3>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-zinc-200 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
              <Globe size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-zinc-500">Web Dev Tasks</p>
              <h3 className="text-2xl font-bold text-zinc-900">{categoryCounts.web}</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Tasks */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-zinc-200 shadow-sm p-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-zinc-900">Recent Tasks</h3>
            <button 
              onClick={() => setCurrentView('tasks')}
              className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
            >
              View All
            </button>
          </div>
          
          {recentTasks.length > 0 ? (
            <div className="space-y-4">
              {recentTasks.map(task => (
                <div key={task.id} className="flex items-center justify-between p-4 hover:bg-zinc-50 rounded-2xl transition-colors border border-transparent hover:border-zinc-200">
                  <div className="flex items-center gap-4">
                    <div className={`w-2 h-2 rounded-full ${
                      task.status === 'done' ? 'bg-emerald-500' : 
                      task.status === 'in-progress' ? 'bg-amber-500' : 'bg-zinc-300'
                    }`} />
                    <div>
                      <h4 className="font-medium text-zinc-900">{task.title}</h4>
                      <p className="text-xs text-zinc-500 mt-0.5">{task.category}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-zinc-500 bg-zinc-100 px-3 py-1.5 rounded-lg">
                    <Clock size={14} />
                    {new Date(task.createdAt).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-zinc-50 rounded-2xl border border-dashed border-zinc-200">
              <p className="text-zinc-500 mb-4">No tasks created yet.</p>
              <button 
                onClick={() => setCurrentView('tasks')}
                className="bg-zinc-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-zinc-800"
              >
                Create your first task
              </button>
            </div>
          )}
        </div>

        {/* Quick Actions / Marketing Promo */}
        <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl shadow-lg p-8 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-10">
            <TrendingUp size={100} />
          </div>
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
              <TrendingUp size={14} />
              Grow Your Business
            </div>
            <h3 className="text-2xl font-bold mb-3">Need more clients?</h3>
            <p className="text-indigo-100 text-sm leading-relaxed mb-8">
              Learn how to use AI Video to market your app and web development services effectively.
            </p>
          </div>
          <button 
            onClick={() => setCurrentView('marketing')}
            className="w-full bg-white text-indigo-600 font-bold py-3 rounded-xl hover:bg-indigo-50 transition-colors relative z-10"
          >
            Open Marketing Playbook
          </button>
        </div>
      </div>
    </div>
  );
}
