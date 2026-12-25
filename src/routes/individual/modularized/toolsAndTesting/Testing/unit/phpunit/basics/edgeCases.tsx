import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Exceptions = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/phpunit/basics/edgeCases/exceptions'));
const PrivateProtected = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/phpunit/basics/edgeCases/privateProtected'));

const EdgeCases: RouteObject[] = [
  {
    path: '/testing/unit/phpunit/basics/edge-cases/exceptions',
    element: <Exceptions />,
  },
  {
    path: '/testing/unit/phpunit/basics/edge-cases/private-protected',
    element: <PrivateProtected />,
  },
];

export default EdgeCases;
