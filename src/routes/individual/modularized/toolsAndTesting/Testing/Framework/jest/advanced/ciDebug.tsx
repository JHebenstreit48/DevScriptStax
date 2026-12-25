import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const CIIntegration = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/jest/advanced/ciDebug/ciIntegration'));
const Debugging = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/jest/advanced/ciDebug/debugging'));

const CiDebug: RouteObject[] = [
  {
    path: '/testing/framework/jest/advanced/ci-debug/ci-integration',
    element: <CIIntegration />,
  },
  {
    path: '/testing/framework/jest/advanced/ci-debug/debugging',
    element: <Debugging />,
  },
];

export default CiDebug;
