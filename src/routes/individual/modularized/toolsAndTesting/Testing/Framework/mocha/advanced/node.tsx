import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ESMVsCJS = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/mocha/advanced/node/esmVsCJS'));
const CLIFlagsProcess = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/mocha/advanced/node/cliFlagsProcess'));

const Node: RouteObject[] = [
  {
    path: '/testing/framework/mocha/advanced/node/esm-vs-cjs',
    element: <ESMVsCJS />,
  },
  {
    path: '/testing/framework/mocha/advanced/node/cli-flags-process',
    element: <CLIFlagsProcess />,
  },
];

export default Node;
