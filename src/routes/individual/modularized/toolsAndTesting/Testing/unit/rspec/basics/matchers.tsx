import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const BuiltIn = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/rspec/basics/matchers/builtIn'));
const Custom = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/rspec/basics/matchers/custom'));

const Matchers: RouteObject[] = [
  {
    path: '/testing/unit/rspec/basics/matchers/built-in',
    element: <BuiltIn />,
  },
  {
    path: '/testing/unit/rspec/basics/matchers/custom',
    element: <Custom />,
  },
];

export default Matchers;
