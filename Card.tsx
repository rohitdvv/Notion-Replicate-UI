
import React, { useState, useRef, useEffect } from 'react';
import { Task, Complexity, TimeConstraint } from '../types';
import { MessageSquare, Paperclip, Clock, Trash2, Brain, Zap, Loader2 } from 'lucide-react';

interface CardProps {
  task: Task;
  onDragStart: (e: React.DragEvent) => void;
  onUpdate: (updates: Partial<Task>) => void;
  onDelete: () => void;
}

const COMPLEXITIES: Complexity[] = ['Easy', 'Medium', 'Hard'];
const TIME_CONSTRAINTS: TimeConstraint[] = ['Low', 'Medium', 'High'];

export const Card: React.FC<CardProps> = ({ task, onDragStart, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(!task.title);
  const [title, setTitle] = useState(task.title);
  const [imgLoading, setImgLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) inputRef.current.focus();
  }, [isEditing]);

  const handleBlur = () => {
    setIsEditing(false);
    if (title !== task.title) {
      setImgLoading(true);
      onUpdate({ title });
    }
  };

  const cycleComplexity = (e: React.MouseEvent) => {
    e.stopPropagation();
    const currentIdx = COMPLEXITIES.indexOf(task.complexity || 'Medium');
    const nextIdx = (currentIdx + 1) % COMPLEXITIES.length;
    onUpdate({ complexity: COMPLEXITIES[nextIdx] });
  };

  const cycleTime = (e: React.MouseEvent) => {
    e.stopPropagation();
    const currentIdx = TIME_CONSTRAINTS.indexOf(task.timeConstraint || 'Medium');
    const nextIdx = (currentIdx + 1) % TIME_CONSTRAINTS.length;
    onUpdate({ timeConstraint: TIME_CONSTRAINTS[nextIdx] });
  };

  const complexityColors = {
    Easy: 'bg-green-50 text-green-700 border-green-100 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800/40',
    Medium: 'bg-blue-50 text-blue-700 border-blue-100 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800/40',
    Hard: 'bg-red-50 text-red-700 border-red-100 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800/40'
  };

  const timeColors = {
    Low: 'bg-gray-50 text-gray-600 border-gray-100 dark:bg-[#373737] dark:text-gray-400 dark:border-gray-700',
    Medium: 'bg-purple-50 text-purple-700 border-purple-100 dark:bg-purple-900/20 dark:text-purple-400 dark:border-purple-800/40',
    High: 'bg-orange-50 text-orange-700 border-orange-100 dark:bg-orange-900/20 dark:text-orange-400 dark:border-orange-800/40'
  };

  return (
    <div 
      draggable 
      onDragStart={onDragStart}
      className="bg-white dark:bg-[#252525] rounded-[4px] border border-gray-200 dark:border-[#2e2e2e] shadow-sm hover:border-gray-300 dark:hover:border-[#3f3f3f] hover:bg-gray-50 dark:hover:bg-[#2c2c2c] transition-all cursor-pointer group relative overflow-hidden active:cursor-grabbing mb-2"
    >
      <div className="absolute top-1.5 right-1.5 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-20">
        <button 
          onClick={(e) => { e.stopPropagation(); onDelete(); }}
          className="p-1 rounded bg-white/90 dark:bg-[#2c2c2c] hover:bg-red-50 dark:hover:bg-red-900/40 text-red-400 shadow-sm border border-gray-200 dark:border-[#373737]"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>

      {task.coverImage && (
        <div className="h-28 w-full border-b border-gray-100 dark:border-[#2e2e2e] overflow-hidden relative bg-gray-50 dark:bg-[#202020]" onClick={() => setIsEditing(true)}>
          {imgLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-50/50 dark:bg-black/20">
               <Loader2 className="w-4 h-4 animate-spin text-gray-300" />
            </div>
          )}
          <img 
            src={task.coverImage} 
            alt="Cover" 
            className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-500"
            onLoad={() => setImgLoading(false)}
          />
        </div>
      )}

      <div className="p-3">
        <div onClick={() => setIsEditing(true)}>
          {isEditing ? (
             <input 
               ref={inputRef}
               value={title}
               onChange={(e) => setTitle(e.target.value)}
               onBlur={handleBlur}
               onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.blur()}
               placeholder="What needs to be done?"
               className="w-full text-sm font-normal border-none focus:ring-0 p-0 text-[#37352f] dark:text-white bg-transparent outline-none"
             />
          ) : (
            <h3 className={`text-sm font-normal leading-tight mb-2 ${title ? 'text-[#37352f] dark:text-white' : 'text-gray-300 italic dark:text-gray-600'}`}>
              {title || 'Untitled Task'}
            </h3>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5 mb-3 mt-1">
          <button 
            onClick={cycleComplexity}
            title="Cycle Complexity"
            className={`flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded border font-medium transition-colors ${complexityColors[task.complexity || 'Medium']}`}
          >
            <Brain className="w-2.5 h-2.5" />
            {task.complexity || 'Medium'}
          </button>

          <button 
            onClick={cycleTime}
            title="Cycle Time"
            className={`flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded border font-medium transition-colors ${timeColors[task.timeConstraint || 'Medium']}`}
          >
            <Clock className="w-2.5 h-2.5" />
            {task.timeConstraint || 'Medium'}
          </button>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-[11px] text-gray-400 dark:text-gray-500">
            <Zap className="w-3 h-3" />
            <span className="text-[10px]">Active</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400 dark:text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity ml-auto">
            <MessageSquare className="w-3 h-3" />
            <Paperclip className="w-3 h-3" />
          </div>
        </div>
      </div>
    </div>
  );
};
