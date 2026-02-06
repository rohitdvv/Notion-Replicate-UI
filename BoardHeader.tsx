
import React, { useState, useRef, useEffect } from 'react';
import { Layout, Search, Filter, MoreHorizontal, Share2, Star, Table, Kanban, Clock, ChevronDown, Check, Moon, Sun } from 'lucide-react';
import { Complexity } from '../types';

interface BoardHeaderProps {
  boardName: string;
  currentView: 'Board' | 'Table' | 'Timeline';
  onViewChange: (view: 'Board' | 'Table' | 'Timeline') => void;
  onSearchChange: (query: string) => void;
  onNewBoard: () => void;
  onRenameBoard: () => void;
  complexityFilter: Complexity | 'All';
  onComplexityFilterChange: (filter: Complexity | 'All') => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export const BoardHeader: React.FC<BoardHeaderProps> = ({ 
  boardName, 
  currentView, 
  onViewChange, 
  onSearchChange, 
  onNewBoard, 
  onRenameBoard,
  complexityFilter,
  onComplexityFilterChange,
  isDarkMode,
  onToggleDarkMode
}) => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (filterRef.current && !filterRef.current.contains(event.target as Node)) {
        setIsFilterOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filterOptions: (Complexity | 'All')[] = ['All', 'Easy', 'Medium', 'Hard'];

  return (
    <header className="px-12 pt-8 pb-0 border-b border-gray-100 dark:border-[#2e2e2e] bg-white dark:bg-[#191919] transition-colors duration-200">
      <div className="flex items-center gap-2 mb-4 group cursor-pointer">
        <div className="p-1 rounded hover:bg-gray-100 dark:hover:bg-[#2c2c2c]">
           <Layout className="w-5 h-5 text-gray-400" />
        </div>
        <nav className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2">
           <span>Workspace</span>
           <span>/</span>
           <span className="text-gray-900 dark:text-white font-medium">{boardName}</span>
        </nav>
      </div>

      <div className="flex items-center justify-between mb-6">
        <h1 
          className="text-3xl font-bold text-[#37352f] dark:text-white cursor-pointer hover:bg-gray-50 dark:hover:bg-[#2c2c2c] px-1 rounded transition-colors" 
          onClick={onRenameBoard}
        >
          {boardName}
        </h1>
        <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
           <button 
             onClick={onToggleDarkMode}
             className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-[#2c2c2c] transition-colors"
             title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
           >
             {isDarkMode ? <Sun className="w-4 h-4 text-yellow-500" /> : <Moon className="w-4 h-4" />}
           </button>
           <button className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-[#2c2c2c] flex items-center gap-1.5 px-2">
             <Share2 className="w-4 h-4" /> Share
           </button>
           <button className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-[#2c2c2c]">
             <Star className="w-4 h-4" />
           </button>
           <button onClick={onRenameBoard} className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-[#2c2c2c]" title="Rename Board">
             <MoreHorizontal className="w-4 h-4" />
           </button>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4 text-sm relative">
          <button 
            onClick={() => onViewChange('Board')}
            className={`flex items-center gap-1.5 pb-2 px-1 transition-all border-b-2 ${currentView === 'Board' ? 'font-semibold text-gray-900 dark:text-white border-gray-900 dark:border-white' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white border-transparent'}`}
          >
            <Kanban className="w-4 h-4" /> Board
          </button>
          <button 
            onClick={() => onViewChange('Table')}
            className={`flex items-center gap-1.5 pb-2 px-1 transition-all border-b-2 ${currentView === 'Table' ? 'font-semibold text-gray-900 dark:text-white border-gray-900 dark:border-white' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white border-transparent'}`}
          >
            <Table className="w-4 h-4" /> Table
          </button>
          <button 
            onClick={() => onViewChange('Timeline')}
            className={`flex items-center gap-1.5 pb-2 px-1 transition-all border-b-2 ${currentView === 'Timeline' ? 'font-semibold text-gray-900 dark:text-white border-gray-900 dark:border-white' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white border-transparent'}`}
          >
            <Clock className="w-4 h-4" /> Timeline
          </button>
        </div>

        <div className="flex items-center gap-2 pb-2">
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-2 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Search tasks..." 
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-8 py-1 rounded-md text-sm border-none focus:ring-1 focus:ring-gray-200 dark:focus:ring-[#373737] w-48 bg-gray-50 dark:bg-[#252525] focus:bg-white dark:focus:bg-[#2f2f2f] dark:text-white transition-all outline-none"
            />
          </div>

          <div className="relative" ref={filterRef}>
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className={`text-sm flex items-center gap-1 hover:bg-gray-100 dark:hover:bg-[#2c2c2c] px-2 py-1 rounded transition-colors ${complexityFilter !== 'All' ? 'text-blue-600 dark:text-blue-400 font-medium' : 'text-gray-500 dark:text-gray-400'}`}
            >
               <Filter className="w-4 h-4" /> Filter
               {complexityFilter !== 'All' && <span className="ml-0.5 text-[10px] bg-blue-100 dark:bg-blue-900/40 dark:text-blue-300 px-1 rounded">{complexityFilter}</span>}
            </button>

            {isFilterOpen && (
              <div className="absolute right-0 top-full mt-1 bg-white dark:bg-[#252525] border border-gray-200 dark:border-[#373737] shadow-xl rounded-lg py-1.5 w-48 z-50">
                <div className="px-3 py-1 text-[10px] uppercase font-bold text-gray-400 dark:text-gray-500 tracking-wider">Filter by Complexity</div>
                {filterOptions.map(option => (
                  <button
                    key={option}
                    onClick={() => {
                      onComplexityFilterChange(option);
                      setIsFilterOpen(false);
                    }}
                    className="w-full text-left px-3 py-1.5 text-sm hover:bg-gray-50 dark:hover:bg-[#2f2f2f] dark:text-gray-200 flex items-center justify-between transition-colors"
                  >
                    <span>{option}</span>
                    {complexityFilter === option && <Check className="w-3.5 h-3.5 text-blue-500" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button 
            onClick={onNewBoard}
            className="text-sm bg-blue-600 dark:bg-blue-500 text-white font-medium px-4 py-1.5 rounded hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors shadow-sm"
          >
             New Board
          </button>
        </div>
      </div>
    </header>
  );
};
