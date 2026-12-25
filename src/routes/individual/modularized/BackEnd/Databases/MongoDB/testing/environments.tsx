import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const MemoryServer = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/MongoDB/testing/environments/memoryServer'));
const Integration = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/MongoDB/testing/environments/integration'));

const Environments: RouteObject[] = [
  {
    path: '/mongodb/testing/environments/memory-server',
    element: <MemoryServer />,
  },
  {
    path: '/mongodb/testing/environments/integration',
    element: <Integration />,
  },
];

export default Environments;
