import type { Subpage } from '@/types/navigation';

const TasksDebug: Subpage = {
  name: 'Tasks & Debugging',
  subpages: [
    {
      name: 'Tasks',
      path: '/tools/vscode/advanced/tasks-debug/tasks',
    },
    {
      name: 'launch.json',
      path: '/tools/vscode/advanced/tasks-debug/launch-json',
    },
    {
      name: 'Debugging Tips',
      path: '/tools/vscode/advanced/tasks-debug/debugging-tips',
    },
  ],
};

export default TasksDebug;
