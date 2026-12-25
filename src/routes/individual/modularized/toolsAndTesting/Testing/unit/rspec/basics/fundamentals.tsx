import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Introduction = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/rspec/basics/fundamentals/introduction'));
const InstallSetup = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/rspec/basics/fundamentals/installSetup'));
const FirstTest = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/rspec/basics/fundamentals/firstTest'));
const RunningTests = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/rspec/basics/fundamentals/runningTests'));

const Fundamentals: RouteObject[] = [
  {
    path: '/testing/unit/rspec/basics/fundamentals/introduction',
    element: <Introduction />,
  },
  {
    path: '/testing/unit/rspec/basics/fundamentals/install-setup',
    element: <InstallSetup />,
  },
  {
    path: '/testing/unit/rspec/basics/fundamentals/first-test',
    element: <FirstTest />,
  },
  {
    path: '/testing/unit/rspec/basics/fundamentals/running-tests',
    element: <RunningTests />,
  },
];

export default Fundamentals;
