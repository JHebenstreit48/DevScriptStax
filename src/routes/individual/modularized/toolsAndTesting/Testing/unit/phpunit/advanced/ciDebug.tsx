import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const CIIntegration = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/phpunit/advanced/ciDebug/ciIntegration'));
const Debugging = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/phpunit/advanced/ciDebug/debugging'));

const CiDebug: RouteObject[] = [
  {
    path: '/testing/unit/phpunit/advanced/ci-debug/ci-integration',
    element: <CIIntegration />,
  },
  {
    path: '/testing/unit/phpunit/advanced/ci-debug/debugging',
    element: <Debugging />,
  },
];

export default CiDebug;
