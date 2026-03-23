export type TaskStatus = 'todo' | 'in-progress' | 'done';
export type TaskCategory = 'App Dev' | 'AI Video' | 'Web Dev' | 'Marketing' | 'Other';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  category: TaskCategory;
  createdAt: number;
}

export type ViewState = 'dashboard' | 'tasks' | 'marketing' | 'ai-assistant';
