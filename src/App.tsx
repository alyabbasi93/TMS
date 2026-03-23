import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { TaskBoard } from './components/TaskBoard';
import { MarketingPlaybook } from './components/MarketingPlaybook';
import { AIAssistant } from './components/AIAssistant';
import { Task, ViewState } from './types';

// Initial dummy data to help the user get started
const initialTasks: Task[] = [
  {
    id: '1',
    title: 'Set up portfolio website',
    description: 'Create a landing page showcasing my app development and AI video services.',
    status: 'in-progress',
    category: 'Web Dev',
    createdAt: Date.now() - 86400000 * 2
  },
  {
    id: '2',
    title: 'Generate first AI marketing video',
    description: 'Use HeyGen or Veo to create a 30s explainer video for my services.',
    status: 'todo',
    category: 'AI Video',
    createdAt: Date.now() - 86400000
  },
  {
    id: '3',
    title: 'Draft client outreach email',
    description: 'Ask the AI Strategist to write a cold email template.',
    status: 'todo',
    category: 'Marketing',
    createdAt: Date.now()
  }
];

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  
  // Load tasks from localStorage or use initial tasks
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('devmarketer_tasks');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return initialTasks;
      }
    }
    return initialTasks;
  });

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('devmarketer_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard tasks={tasks} setCurrentView={setCurrentView} />;
      case 'tasks':
        return <TaskBoard tasks={tasks} setTasks={setTasks} />;
      case 'marketing':
        return <MarketingPlaybook />;
      case 'ai-assistant':
        return <AIAssistant />;
      default:
        return <Dashboard tasks={tasks} setCurrentView={setCurrentView} />;
    }
  };

  return (
    <div className="flex h-screen bg-[#f5f5f5] font-sans overflow-hidden">
      <Sidebar 
        currentView={currentView} 
        setCurrentView={setCurrentView} 
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />
      
      <main className="flex-1 h-full overflow-y-auto p-4 md:p-8 custom-scrollbar">
        <div className="h-full max-w-7xl mx-auto">
          {renderView()}
        </div>
      </main>
    </div>
  );
}
