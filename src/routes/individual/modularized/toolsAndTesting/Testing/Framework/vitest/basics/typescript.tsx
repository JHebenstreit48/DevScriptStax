import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Setup = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/vitest/basics/typescript/setup'));
const PathAliases = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/vitest/basics/typescript/pathAliases'));

const Typescript: RouteObject[] = [
  {
    path: '/testing/framework/vitest/basics/typescript/setup',
    element: <Setup />,
  },
  {
    path: '/testing/framework/vitest/basics/typescript/path-aliases',
    element: <PathAliases />,
  },
];

export default Typescript;
