import React from 'react';
import { LayoutDashboard, CheckSquare, Lightbulb, Bot, Menu, X } from 'lucide-react';
import { ViewState } from '../types';

interface SidebarProps {
  currentView: ViewState;
  setCurrentView: (view: ViewState) => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (isOpen: boolean) => void;
}

export function Sidebar({ currentView, setCurrentView, isMobileOpen, setIsMobileOpen }: SidebarProps) {
  const navItems: { id: ViewState; label: string; icon: React.ElementType }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'tasks', label: 'Task Tracker', icon: CheckSquare },
    { id: 'marketing', label: 'Marketing Playbook', icon: Lightbulb },
    { id: 'ai-assistant', label: 'AI Strategist', icon: Bot },
  ];

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-zinc-950 text-zinc-300 border-r border-zinc-800 w-64">
      <div className="p-6">
        <h1 className="text-xl font-bold text-white flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold">DM</span>
          </div>
          DevMarketer
        </h1>
        <p className="text-xs text-zinc-500 mt-2">IT & Agency Manager</p>
      </div>
      
      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setCurrentView(item.id);
                setIsMobileOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive 
                  ? 'bg-indigo-600/10 text-indigo-400 font-medium' 
                  : 'hover:bg-zinc-900 hover:text-white'
              }`}
            >
              <Icon size={20} className={isActive ? 'text-indigo-400' : 'text-zinc-500'} />
              {item.label}
            </button>
          );
        })}
      </nav>
      
      <div className="p-6 border-t border-zinc-800">
        <div className="bg-zinc-900 rounded-xl p-4">
          <p className="text-xs font-medium text-zinc-400 uppercase tracking-wider mb-2">Pro Tip</p>
          <p className="text-sm text-zinc-300">Use the AI Strategist to write your next AI Video script!</p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Toggle */}
      <button 
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-zinc-900 rounded-lg text-white"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
      >
        {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Desktop Sidebar */}
      <div className="hidden md:block h-screen sticky top-0">
        <SidebarContent />
      </div>

      {/* Mobile Sidebar Overlay */}
      {isMobileOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-black/80 backdrop-blur-sm" onClick={() => setIsMobileOpen(false)}>
          <div className="h-full w-64 shadow-2xl" onClick={e => e.stopPropagation()}>
            <SidebarContent />
          </div>
        </div>
      )}
    </>
  );
}
