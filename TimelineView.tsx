
import React from 'react';
import { Task } from '../types';
import { Circle } from 'lucide-react';

interface TimelineViewProps {
  tasks: Task[];
}

export const TimelineView: React.FC<TimelineViewProps> = ({ tasks }) => {
  const sortedTasks = [...tasks].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <div className="px-12 py-12 max-w-3xl mx-auto">
      <div className="relative border-l-2 border-gray-100 dark:border-[#2e2e2e] pl-8 space-y-12 transition-colors duration-200">
        {sortedTasks.map((task, idx) => (
          <div key={task.id} className="relative">
            <div className="absolute -left-[41px] top-1 p-1 bg-white dark:bg-[#191919]">
              <Circle className={`w-4 h-4 transition-colors ${idx === 0 ? 'fill-blue-500 text-blue-500' : 'fill-gray-200 text-gray-200 dark:fill-[#373737] dark:text-[#373737]'}`} />
            </div>
            <div>
              <div className="text-[11px] text-gray-400 dark:text-gray-500 font-medium mb-1 uppercase tracking-wider">
                {new Date(task.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
              </div>
              <h3 className="text-lg font-semibold text-[#37352f] dark:text-white mb-2 transition-colors">
                {task.title || "Untitled Task"}
              </h3>
              <div className="flex items-center gap-3">
                <span className="text-xs px-2 py-0.5 rounded bg-gray-100 dark:bg-[#2c2c2c] text-gray-600 dark:text-gray-400 font-medium transition-colors">{task.status}</span>
                <span className="text-xs text-gray-400 dark:text-gray-600">•</span>
                <span className="text-xs text-gray-400 dark:text-gray-500 font-medium">{task.complexity} Complexity</span>
              </div>
            </div>
          </div>
        ))}
        {tasks.length === 0 && (
          <div className="text-gray-400 dark:text-gray-600 italic py-8">
            No history to show yet. Start adding tasks in the Board view!
          </div>
        )}
      </div>
    </div>
  );
};
