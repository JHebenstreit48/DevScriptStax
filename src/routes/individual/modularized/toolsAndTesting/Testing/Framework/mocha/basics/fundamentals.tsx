import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Intro = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/mocha/basics/fundamentals/intro'));
const InstallSetup = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/mocha/basics/fundamentals/installSetup'));
const FirstTest = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/mocha/basics/fundamentals/firstTest'));
const RunningTests = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/mocha/basics/fundamentals/runningTests'));

const Fundamentals: RouteObject[] = [
  {
    path: '/testing/framework/mocha/basics/fundamentals/intro',
    element: <Intro />,
  },
  {
    path: '/testing/framework/mocha/basics/fundamentals/install-setup',
    element: <InstallSetup />,
  },
  {
    path: '/testing/framework/mocha/basics/fundamentals/first-test',
    element: <FirstTest />,
  },
  {
    path: '/testing/framework/mocha/basics/fundamentals/running-tests',
    element: <RunningTests />,
  },
];

export default Fundamentals;
