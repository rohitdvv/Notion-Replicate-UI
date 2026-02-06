
import React from 'react';
import { Task, Column, Complexity, TimeConstraint } from '../types';
import { Trash2, Plus, ChevronDown } from 'lucide-react';

interface TableViewProps {
  tasks: Task[];
  columns: Column[];
  onUpdateTask: (id: string, updates: Partial<Task>) => void;
  onDeleteTask: (id: string) => void;
  onAddTask: () => void;
}

const COMPLEXITIES: Complexity[] = ['Easy', 'Medium', 'Hard'];
const TIME_CONSTRAINTS: TimeConstraint[] = ['Low', 'Medium', 'High'];

export const TableView: React.FC<TableViewProps> = ({ tasks, columns, onUpdateTask, onDeleteTask, onAddTask }) => {
  return (
    <div className="px-12 py-8 overflow-x-auto">
      <div className="min-w-max border rounded-md border-gray-100 dark:border-[#2e2e2e] overflow-hidden bg-white dark:bg-[#191919] transition-colors duration-200">
        <table className="w-full text-sm text-left text-[#37352f] dark:text-[#d3d3d3] border-collapse">
          <thead className="bg-gray-50/50 dark:bg-[#1f1f1f] text-[11px] uppercase text-gray-400 dark:text-gray-500 border-b border-gray-100 dark:border-[#2e2e2e]">
            <tr>
              <th className="px-4 py-2.5 font-semibold border-r border-gray-100 dark:border-[#2e2e2e] w-96">Name</th>
              <th className="px-4 py-2.5 font-semibold border-r border-gray-100 dark:border-[#2e2e2e] w-48">Status</th>
              <th className="px-4 py-2.5 font-semibold border-r border-gray-100 dark:border-[#2e2e2e] w-40">Complexity</th>
              <th className="px-4 py-2.5 font-semibold border-r border-gray-100 dark:border-[#2e2e2e] w-40">Time</th>
              <th className="px-4 py-2.5 font-semibold w-12"></th>
            </tr>
          </thead>
          <tbody>
            {tasks.map(task => (
              <tr key={task.id} className="border-b border-gray-100 dark:border-[#2e2e2e] group hover:bg-gray-50/30 dark:hover:bg-[#202020] transition-colors">
                <td className="px-4 py-2 border-r border-gray-100 dark:border-[#2e2e2e] relative">
                  <input 
                    type="text"
                    value={task.title}
                    onChange={(e) => onUpdateTask(task.id, { title: e.target.value })}
                    placeholder="Untitled"
                    className="w-full bg-transparent border-none focus:ring-0 p-0 text-sm font-medium placeholder-gray-300 dark:placeholder-gray-700 outline-none dark:text-white"
                  />
                </td>

                <td className="px-4 py-2 border-r border-gray-100 dark:border-[#2e2e2e]">
                  <div className="relative flex items-center group/select">
                    <select 
                      value={task.status}
                      onChange={(e) => onUpdateTask(task.id, { status: e.target.value })}
                      className="appearance-none bg-gray-100 dark:bg-[#2c2c2c] hover:bg-gray-200/70 dark:hover:bg-[#373737] px-2 py-0.5 rounded text-[11px] font-medium transition-colors outline-none cursor-pointer pr-5 dark:text-gray-200"
                    >
                      {columns.map(col => (
                        <option key={col.id} value={col.id}>{col.title}</option>
                      ))}
                    </select>
                    <ChevronDown className="w-3 h-3 absolute right-1.5 pointer-events-none text-gray-400" />
                  </div>
                </td>

                <td className="px-4 py-2 border-r border-gray-100 dark:border-[#2e2e2e]">
                  <div className="relative flex items-center group/select">
                    <select 
                      value={task.complexity || 'Medium'}
                      onChange={(e) => onUpdateTask(task.id, { complexity: e.target.value as Complexity })}
                      className={`appearance-none px-2 py-0.5 rounded text-[11px] font-medium transition-colors outline-none cursor-pointer pr-5
                        ${task.complexity === 'Easy' ? 'bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400' : 
                          task.complexity === 'Hard' ? 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400' : 
                          'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'}`}
                    >
                      {COMPLEXITIES.map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                    <ChevronDown className="w-3 h-3 absolute right-1.5 pointer-events-none text-gray-400 opacity-60" />
                  </div>
                </td>

                <td className="px-4 py-2 border-r border-gray-100 dark:border-[#2e2e2e]">
                  <div className="relative flex items-center group/select">
                    <select 
                      value={task.timeConstraint || 'Medium'}
                      onChange={(e) => onUpdateTask(task.id, { timeConstraint: e.target.value as TimeConstraint })}
                      className={`appearance-none px-2 py-0.5 rounded text-[11px] font-medium transition-colors outline-none cursor-pointer pr-5
                        ${task.timeConstraint === 'High' ? 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400' : 
                          task.timeConstraint === 'Low' ? 'bg-gray-50 text-gray-600 dark:bg-[#2c2c2c] dark:text-gray-400' : 
                          'bg-purple-50 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400'}`}
                    >
                      {TIME_CONSTRAINTS.map(t => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                    <ChevronDown className="w-3 h-3 absolute right-1.5 pointer-events-none text-gray-400 opacity-60" />
                  </div>
                </td>

                <td className="px-4 py-2 text-center">
                  <button 
                    onClick={() => onDeleteTask(task.id)}
                    className="p-1 rounded hover:bg-red-50 dark:hover:bg-red-900/20 text-red-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        <button 
          onClick={onAddTask}
          className="w-full text-left px-4 py-3 text-gray-400 dark:text-gray-500 hover:bg-gray-50 dark:hover:bg-[#202020] transition-colors flex items-center gap-2 group"
        >
          <Plus className="w-4 h-4 text-gray-300 dark:text-gray-600 group-hover:text-gray-500 dark:group-hover:text-gray-400" />
          <span className="text-sm group-hover:text-gray-600 dark:group-hover:text-gray-400">New</span>
        </button>
      </div>

      {tasks.length === 0 && (
        <div className="mt-8 text-center text-gray-400 dark:text-gray-600 text-sm italic">
          No tasks found in this view.
        </div>
      )}
    </div>
  );
};
