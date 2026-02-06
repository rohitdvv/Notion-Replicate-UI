
import React, { useState } from 'react';
import { KanbanData, Status, Task } from '../types';
import { Column } from './Column';

interface KanbanBoardProps {
  data: KanbanData;
  onUpdateTask: (taskId: string, newStatus: Status) => void;
  onUpdateTaskProperty: (taskId: string, updates: Partial<Task>) => void;
  onDeleteTask: (taskId: string) => void;
  onAddTask: (status: Status) => void;
  onAddColumn: (title: string) => void;
  onDeleteColumn: (columnId: Status) => void;
  onRenameColumn: (columnId: Status) => void;
}

export const KanbanBoard: React.FC<KanbanBoardProps> = ({ 
  data, 
  onUpdateTask, 
  onUpdateTaskProperty,
  onDeleteTask,
  onAddTask,
  onAddColumn,
  onDeleteColumn,
  onRenameColumn
}) => {
  const [dragOverColumnId, setDragOverColumnId] = useState<Status | null>(null);

  const handleDragStart = (e: React.DragEvent, taskId: string) => {
    e.dataTransfer.setData('taskId', taskId);
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDragOver = (e: React.DragEvent, columnId: Status) => {
    e.preventDefault();
    setDragOverColumnId(columnId);
  };

  const handleDragLeave = () => {
    setDragOverColumnId(null);
  };

  const handleDrop = (e: React.DragEvent, status: Status) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('taskId');
    if (taskId) {
      onUpdateTask(taskId, status);
    }
    setDragOverColumnId(null);
  };

  return (
    <div className="flex gap-6 items-start min-w-max h-full">
      {data.columns.map(column => (
        <Column
          key={column.id}
          column={column}
          tasks={data.tasks.filter(t => t.status === column.id)}
          onDragStart={handleDragStart}
          onDragOver={(e) => handleDragOver(e, column.id)}
          onDragLeave={handleDragLeave}
          onDrop={(e) => handleDrop(e, column.id)}
          isDraggingOver={dragOverColumnId === column.id}
          onAddTask={() => onAddTask(column.id)}
          onUpdateTaskProperty={onUpdateTaskProperty}
          // Fix: Use onDeleteTask from props instead of non-existent handleDeleteTask
          onDeleteTask={onDeleteTask}
          onDeleteColumn={() => onDeleteColumn(column.id)}
          onRenameColumn={() => onRenameColumn(column.id)}
        />
      ))}
      
      {/* Notion-style Add Group placeholder */}
      <div className="w-[280px] shrink-0 pt-2">
        <button 
          onClick={() => {
            const name = prompt("Enter a name for this new group:");
            if (name) onAddColumn(name);
          }}
          className="w-full text-left text-gray-400 hover:text-gray-600 hover:bg-gray-100 px-3 py-2 rounded transition-all text-sm font-medium flex items-center gap-2"
        >
          <span className="text-lg leading-none">+</span> Add a group
        </button>
      </div>
    </div>
  );
};
