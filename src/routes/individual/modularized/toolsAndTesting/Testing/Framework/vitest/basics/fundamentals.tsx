import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Intro = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/vitest/basics/fundamentals/intro'));
const InstallSetup = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/vitest/basics/fundamentals/installSetup'));
const FirstTest = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/vitest/basics/fundamentals/firstTest'));
const RunningTests = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/vitest/basics/fundamentals/runningTests'));

const Fundamentals: RouteObject[] = [
  {
    path: '/testing/framework/vitest/basics/fundamentals/intro',
    element: <Intro />,
  },
  {
    path: '/testing/framework/vitest/basics/fundamentals/install-setup',
    element: <InstallSetup />,
  },
  {
    path: '/testing/framework/vitest/basics/fundamentals/first-test',
    element: <FirstTest />,
  },
  {
    path: '/testing/framework/vitest/basics/fundamentals/running-tests',
    element: <RunningTests />,
  },
];

export default Fundamentals;
