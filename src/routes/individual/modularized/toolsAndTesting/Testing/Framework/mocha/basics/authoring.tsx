import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const SuitesCases = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/mocha/basics/authoring/suitesCases'));
const Hooks = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/mocha/basics/authoring/hooks'));
const AsyncPatterns = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/mocha/basics/authoring/asyncPatterns'));

const Authoring: RouteObject[] = [
  {
    path: '/testing/framework/mocha/basics/authoring/suites-cases',
    element: <SuitesCases />,
  },
  {
    path: '/testing/framework/mocha/basics/authoring/hooks',
    element: <Hooks />,
  },
  {
    path: '/testing/framework/mocha/basics/authoring/async-patterns',
    element: <AsyncPatterns />,
  },
];

export default Authoring;
