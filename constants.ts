
import { KanbanData } from './types';

export const INITIAL_DATA: KanbanData = {
  boardName: 'Project Tasks',
  columns: [
    { id: 'To Do', title: 'To Do', color: 'bg-gray-200' },
    { id: 'In Progress', title: 'In Progress', color: 'bg-blue-200' },
    { id: 'Done', title: 'Done', color: 'bg-green-200' },
  ],
  tasks: [
    {
      id: '1',
      title: 'Design System Audit',
      status: 'To Do',
      complexity: 'Hard',
      timeConstraint: 'High',
      tags: ['Design'],
      createdAt: '2023-10-01',
      coverImage: 'https://picsum.photos/seed/design/400/200'
    },
    {
      id: '2',
      title: 'API Integration',
      status: 'In Progress',
      complexity: 'Medium',
      timeConstraint: 'Medium',
      tags: ['Engineering'],
      createdAt: '2023-10-02',
    }
  ]
};
