import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Tasks = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/editors/vsCode/advanced/tasksDebug/tasks'));
const LaunchJson = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/editors/vsCode/advanced/tasksDebug/launchJson'));
const DebuggingTips = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/editors/vsCode/advanced/tasksDebug/debuggingTips'));

const TasksDebug: RouteObject[] = [
  {
    path: '/tools/vscode/advanced/tasks-debug/tasks',
    element: <Tasks />,
  },
  {
    path: '/tools/vscode/advanced/tasks-debug/launch-json',
    element: <LaunchJson />,
  },
  {
    path: '/tools/vscode/advanced/tasks-debug/debugging-tips',
    element: <DebuggingTips />,
  },
];

export default TasksDebug;
