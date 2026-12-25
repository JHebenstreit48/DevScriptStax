import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const CIIntegration = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/vitest/advanced/ciDebug/ciIntegration'));
const Debugging = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/vitest/advanced/ciDebug/debugging'));

const CiDebug: RouteObject[] = [
  {
    path: '/testing/framework/vitest/advanced/ci-debug/ci-integration',
    element: <CIIntegration />,
  },
  {
    path: '/testing/framework/vitest/advanced/ci-debug/debugging',
    element: <Debugging />,
  },
];

export default CiDebug;
