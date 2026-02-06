
import React from 'react';
import { Column as IColumn, Task } from '../types';
import { Card } from './Card';
import { MoreHorizontal, Plus } from 'lucide-react';

interface ColumnProps {
  column: IColumn;
  tasks: Task[];
  onDragStart: (e: React.DragEvent, taskId: string) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDragLeave: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
  isDraggingOver: boolean;
  onAddTask: () => void;
  onUpdateTaskProperty: (taskId: string, updates: Partial<Task>) => void;
  onDeleteTask: (taskId: string) => void;
  onDeleteColumn: () => void;
  onRenameColumn: () => void;
}

export const Column: React.FC<ColumnProps> = ({ 
  column, 
  tasks, 
  onDragStart, 
  onDragOver, 
  onDragLeave,
  onDrop,
  isDraggingOver,
  onAddTask,
  onUpdateTaskProperty,
  onDeleteTask,
  onDeleteColumn,
  onRenameColumn
}) => {
  const handleMenuClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const action = prompt("Group Actions: 1. Rename, 2. Delete (Type 1 or 2)");
    if (action === "1") onRenameColumn();
    else if (action === "2") onDeleteColumn();
  };

  return (
    <div 
      className={`flex flex-col w-[280px] min-h-[500px] transition-colors rounded-lg ${isDraggingOver ? 'bg-gray-50/80 dark:bg-white/5' : 'bg-transparent'}`}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      <div className="flex items-center justify-between px-2 py-2 group cursor-pointer mb-1">
        <div className="flex items-center gap-2">
          <h2 className={`px-1.5 py-0.5 rounded text-sm font-semibold transition-colors dark:text-gray-100 ${
            column.id === 'To Do' ? 'bg-gray-200 dark:bg-[#373737]' : 
            column.id === 'In Progress' ? 'bg-blue-100 dark:bg-blue-900/30' : 
            column.id === 'Done' ? 'bg-green-100 dark:bg-green-900/30' : 
            'bg-orange-100 dark:bg-orange-900/30'
          }`}>
            {column.title}
          </h2>
          <span className="text-sm text-gray-400 font-medium">{tasks.length}</span>
        </div>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
           <button 
             onClick={handleMenuClick} 
             title="Group Menu"
             className="p-1 rounded hover:bg-gray-100 dark:hover:bg-[#2c2c2c] text-gray-400"
           >
             <MoreHorizontal className="w-4 h-4" />
           </button>
           <button onClick={onAddTask} className="p-1 rounded hover:bg-gray-100 dark:hover:bg-[#2c2c2c] text-gray-400"><Plus className="w-4 h-4" /></button>
        </div>
      </div>

      <div className="flex flex-col gap-2 p-1">
        {tasks.map(task => (
          <Card 
            key={task.id} 
            task={task} 
            onDragStart={(e) => onDragStart(e, task.id)}
            onUpdate={(updates) => onUpdateTaskProperty(task.id, updates)}
            onDelete={() => onDeleteTask(task.id)}
          />
        ))}
        <button onClick={onAddTask} className="flex items-center gap-1 text-sm text-gray-400 dark:text-gray-500 hover:bg-gray-100 dark:hover:bg-[#2c2c2c] p-1.5 rounded mt-1 group transition-colors">
          <Plus className="w-4 h-4 text-gray-300 dark:text-gray-600 group-hover:text-gray-500 dark:group-hover:text-gray-400" />
          <span className="group-hover:text-gray-500 dark:group-hover:text-gray-400">New</span>
        </button>
      </div>
    </div>
  );
};
