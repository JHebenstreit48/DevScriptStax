import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ModulesFunctions = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/vitest/basics/mocking/modulesFunctions'));
const TimersTime = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/vitest/basics/mocking/timersTime'));

const Mocking: RouteObject[] = [
  {
    path: '/testing/framework/vitest/basics/mocking/modules-functions',
    element: <ModulesFunctions />,
  },
  {
    path: '/testing/framework/vitest/basics/mocking/timers-time',
    element: <TimersTime />,
  },
];

export default Mocking;
