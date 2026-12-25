import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Introduction = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/pytest/basics/fundamentals/introduction'));
const InstallSetup = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/pytest/basics/fundamentals/installSetup'));
const FirstTest = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/pytest/basics/fundamentals/firstTest'));
const RunAndCLI = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/pytest/basics/fundamentals/runAndCLI'));

const Fundamentals: RouteObject[] = [
  {
    path: '/pytest/basics/fundamentals/introduction',
    element: <Introduction />,
  },
  {
    path: '/pytest/basics/fundamentals/install-setup',
    element: <InstallSetup />,
  },
  {
    path: '/pytest/basics/fundamentals/first-test',
    element: <FirstTest />,
  },
  {
    path: '/pytest/basics/fundamentals/run-and-cli',
    element: <RunAndCLI />,
  },
];

export default Fundamentals;
