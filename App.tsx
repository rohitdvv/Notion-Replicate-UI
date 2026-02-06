
import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { KanbanBoard } from './components/KanbanBoard';
import { BoardHeader } from './components/BoardHeader';
import { TableView } from './components/TableView';
import { TimelineView } from './components/TimelineView';
import { INITIAL_DATA } from './constants';
import { KanbanData, Task, Status, Column, Complexity } from './types';

type ViewType = 'Board' | 'Table' | 'Timeline';

const App: React.FC = () => {
  const [data, setData] = useState<KanbanData>(INITIAL_DATA);
  const [searchQuery, setSearchQuery] = useState('');
  const [complexityFilter, setComplexityFilter] = useState<Complexity | 'All'>('All');
  const [currentView, setCurrentView] = useState<ViewType>('Board');
  
  // Dark Mode State
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  // Sync Dark Mode with DOM
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  // Intelligent image generation based on task content
  const generateImageForTitle = useCallback((title: string, id: string) => {
    const trimmed = title.trim();
    if (!trimmed) return undefined;
    const categories = ['business', 'tech', 'nature', 'abstract', 'city', 'minimal'];
    const randomCategory = categories[Math.floor(Math.random() * categories.length)];
    return `https://loremflickr.com/400/200/${encodeURIComponent(trimmed.toLowerCase())},${randomCategory}?lock=${id}`;
  }, []);

  const filteredTasks = useMemo(() => {
    return data.tasks.filter(task => {
      const search = searchQuery.toLowerCase();
      const matchesSearch = (
        task.title.toLowerCase().includes(search) ||
        (task.complexity && task.complexity.toLowerCase().includes(search)) ||
        (task.timeConstraint && task.timeConstraint.toLowerCase().includes(search))
      );
      const matchesComplexity = complexityFilter === 'All' || task.complexity === complexityFilter;
      
      return matchesSearch && matchesComplexity;
    });
  }, [data.tasks, searchQuery, complexityFilter]);

  const handleUpdateTaskProperty = (taskId: string, updates: Partial<Task>) => {
    setData(prev => ({
      ...prev,
      tasks: prev.tasks.map(task => {
        if (task.id === taskId) {
          const updated = { ...task, ...updates };
          if (updates.title !== undefined && updates.title !== task.title) {
            updated.coverImage = generateImageForTitle(updates.title, taskId);
          }
          return updated;
        }
        return task;
      })
    }));
  };

  const handleUpdateTaskStatus = (taskId: string, newStatus: Status) => {
    setData(prev => ({
      ...prev,
      tasks: prev.tasks.map(task => 
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    }));
  };

  const handleDeleteTask = (taskId: string) => {
    setData(prev => ({
      ...prev,
      tasks: prev.tasks.filter(task => task.id !== taskId)
    }));
  };

  const handleAddTask = (status: Status) => {
    const newTask: Task = {
      id: Math.random().toString(36).substr(2, 9),
      title: '',
      status,
      complexity: 'Medium',
      timeConstraint: 'Medium',
      createdAt: new Date().toISOString(),
    };
    setData(prev => ({
      ...prev,
      tasks: [...prev.tasks, newTask]
    }));
  };

  const handleCreateNewBoard = () => {
    const name = prompt("Name your new Workspace:", "New Project");
    if (name !== null) {
      const boardTitle = name.trim() || "Untitled Workspace";
      setSearchQuery('');
      setComplexityFilter('All');
      setCurrentView('Board');
      setData({
        boardName: boardTitle,
        columns: [
          { id: 'To Do', title: 'To Do', color: 'bg-gray-100' },
          { id: 'In Progress', title: 'In Progress', color: 'bg-blue-50' },
          { id: 'Done', title: 'Done', color: 'bg-green-50' },
        ],
        tasks: []
      });
    }
  };

  const handleAddColumn = (title: string) => {
    const cleanTitle = title.trim();
    if (!cleanTitle) return;
    const newId = cleanTitle;
    if (data.columns.some(c => c.id === newId)) {
        alert("A group with this name already exists.");
        return;
    }
    setData(prev => ({
      ...prev,
      columns: [...prev.columns, { id: newId, title: cleanTitle, color: 'bg-orange-50' }]
    }));
  };

  const handleRenameColumn = (columnId: Status) => {
    const newName = prompt("Rename group:", columnId);
    if (newName && newName.trim()) {
      const cleanName = newName.trim();
      setData(prev => ({
        ...prev,
        columns: prev.columns.map(c => c.id === columnId ? { ...c, id: cleanName, title: cleanName } : c),
        tasks: prev.tasks.map(t => t.status === columnId ? { ...t, status: cleanName } : t)
      }));
    }
  };

  const handleDeleteColumn = (columnId: Status) => {
    if (confirm(`Are you sure you want to delete "${columnId}" and all its tasks?`)) {
      setData(prev => ({
        ...prev,
        columns: prev.columns.filter(c => c.id !== columnId),
        tasks: prev.tasks.filter(t => t.status !== columnId)
      }));
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#191919] flex flex-col overflow-hidden transition-colors duration-200">
      <BoardHeader 
        boardName={data.boardName}
        currentView={currentView}
        onViewChange={setCurrentView}
        onSearchChange={setSearchQuery} 
        onNewBoard={handleCreateNewBoard}
        onRenameBoard={() => {
            const n = prompt("Rename board:", data.boardName);
            if (n) setData(prev => ({...prev, boardName: n}));
        }}
        complexityFilter={complexityFilter}
        onComplexityFilterChange={setComplexityFilter}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
      />
      <main className="flex-1 overflow-auto custom-scrollbar">
        {currentView === 'Board' ? (
          <div className="px-12 py-8 min-h-full">
            <KanbanBoard 
              data={{ ...data, tasks: filteredTasks }} 
              onUpdateTask={handleUpdateTaskStatus} 
              onUpdateTaskProperty={handleUpdateTaskProperty}
              onDeleteTask={handleDeleteTask}
              onAddTask={handleAddTask}
              onAddColumn={handleAddColumn}
              onDeleteColumn={handleDeleteColumn}
              onRenameColumn={handleRenameColumn}
            />
          </div>
        ) : currentView === 'Table' ? (
          <TableView 
            tasks={filteredTasks} 
            columns={data.columns}
            onUpdateTask={handleUpdateTaskProperty} 
            onDeleteTask={handleDeleteTask}
            onAddTask={() => handleAddTask(data.columns[0]?.id || 'To Do')}
          />
        ) : (
          <TimelineView tasks={filteredTasks} />
        )}
      </main>
    </div>
  );
};

export default App;
