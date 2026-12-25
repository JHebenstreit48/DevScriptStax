import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Introduction = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/devtools/chromeDevtools/basics/fundamentals/introduction'));
const SetupAndShortcuts = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/devtools/chromeDevtools/basics/fundamentals/setupAndShortcuts'));

const Fundamentals: RouteObject[] = [
  {
    path: '/chrome-devtools/basics/fundamentals/introduction',
    element: <Introduction />,
  },
  {
    path: '/chrome-devtools/basics/fundamentals/setup-and-shortcuts',
    element: <SetupAndShortcuts />,
  },
];

export default Fundamentals;
