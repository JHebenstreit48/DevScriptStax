import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Intro = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/jest/basics/fundamentals/intro'));
const InstallSetup = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/jest/basics/fundamentals/installSetup'));
const FirstTest = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/jest/basics/fundamentals/firstTest'));
const RunningTests = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/jest/basics/fundamentals/runningTests'));

const Fundamentals: RouteObject[] = [
  {
    path: '/testing/framework/jest/basics/fundamentals/intro',
    element: <Intro />,
  },
  {
    path: '/testing/framework/jest/basics/fundamentals/install-setup',
    element: <InstallSetup />,
  },
  {
    path: '/testing/framework/jest/basics/fundamentals/first-test',
    element: <FirstTest />,
  },
  {
    path: '/testing/framework/jest/basics/fundamentals/running-tests',
    element: <RunningTests />,
  },
];

export default Fundamentals;
