import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Intro = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/phpunit/basics/fundamentals/intro'));
const InstallSetup = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/phpunit/basics/fundamentals/installSetup'));
const FirstTest = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/phpunit/basics/fundamentals/firstTest'));
const RunningTests = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/phpunit/basics/fundamentals/runningTests'));

const Fundamentals: RouteObject[] = [
  {
    path: '/testing/unit/phpunit/basics/fundamentals/intro',
    element: <Intro />,
  },
  {
    path: '/testing/unit/phpunit/basics/fundamentals/install-setup',
    element: <InstallSetup />,
  },
  {
    path: '/testing/unit/phpunit/basics/fundamentals/first-test',
    element: <FirstTest />,
  },
  {
    path: '/testing/unit/phpunit/basics/fundamentals/running-tests',
    element: <RunningTests />,
  },
];

export default Fundamentals;
