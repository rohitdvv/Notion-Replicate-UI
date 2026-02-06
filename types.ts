
export type Status = string;
export type Complexity = 'Easy' | 'Medium' | 'Hard';
export type TimeConstraint = 'Low' | 'Medium' | 'High';

export interface Task {
  id: string;
  title: string;
  status: Status;
  tags?: string[];
  complexity?: Complexity;
  timeConstraint?: TimeConstraint;
  priority?: 'Low' | 'Medium' | 'High';
  assignee?: string;
  coverImage?: string;
  createdAt: string;
}

export interface Column {
  id: Status;
  title: Status;
  color: string;
}

export interface KanbanData {
  boardName: string;
  tasks: Task[];
  columns: Column[];
}
