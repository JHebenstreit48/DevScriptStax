import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const NodeJsdom = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/vitest/basics/environments/nodeJsdom'));
const HappyDomWebapis = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/vitest/basics/environments/happyDomWebapis'));

const Environments: RouteObject[] = [
  {
    path: '/testing/framework/vitest/basics/environments/node-jsdom',
    element: <NodeJsdom />,
  },
  {
    path: '/testing/framework/vitest/basics/environments/happy-dom-webapis',
    element: <HappyDomWebapis />,
  },
];

export default Environments;
