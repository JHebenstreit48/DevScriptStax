import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const CIIntegration = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/mocha/advanced/ciDebug/ciIntegration'));
const Debugging = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/mocha/advanced/ciDebug/debugging'));

const CiDebug: RouteObject[] = [
  {
    path: '/testing/framework/mocha/advanced/ci-debug/ci-integration',
    element: <CIIntegration />,
  },
  {
    path: '/testing/framework/mocha/advanced/ci-debug/debugging',
    element: <Debugging />,
  },
];

export default CiDebug;
