import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const FunctionsModules = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/jest/basics/mocking/functionsModules'));
const TimersTime = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/jest/basics/mocking/timersTime'));

const Mocking: RouteObject[] = [
  {
    path: '/testing/framework/jest/basics/mocking/functions-modules',
    element: <FunctionsModules />,
  },
  {
    path: '/testing/framework/jest/basics/mocking/timers-time',
    element: <TimersTime />,
  },
];

export default Mocking;
