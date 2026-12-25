import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Optimization = lazy(() => import('@/pages/mainTabs/Languages/Python/Advanced/Performance/Optimization'));
const Profiling = lazy(() => import('@/pages/mainTabs/Languages/Python/Advanced/Performance/Profiling'));
const MemoryManagement = lazy(() => import('@/pages/mainTabs/Languages/Python/Advanced/Performance/MemoryManagement'));

const Performance: RouteObject[] = [
  {
    path: '/languages/python/advanced/performance/optimization',
    element: <Optimization />,
  },
  {
    path: '/languages/python/advanced/performance/profiling',
    element: <Profiling />,
  },
  {
    path: '/languages/python/advanced/performance/memory',
    element: <MemoryManagement />,
  },
];

export default Performance;
