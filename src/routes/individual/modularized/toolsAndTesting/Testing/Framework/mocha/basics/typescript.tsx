import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Setup = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/mocha/basics/typescript/setup'));
const TsNodeConfig = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/mocha/basics/typescript/tsNodeConfig'));

const Typescript: RouteObject[] = [
  {
    path: '/testing/framework/mocha/basics/typescript/setup',
    element: <Setup />,
  },
  {
    path: '/testing/framework/mocha/basics/typescript/ts-node-config',
    element: <TsNodeConfig />,
  },
];

export default Typescript;
