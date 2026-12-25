import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ParallelXdist = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/pytest/advanced/performanceAndParallel/parallelXdist'));
const CachingAndReruns = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/pytest/advanced/performanceAndParallel/cachingAndReruns'));

const PerformanceAndParallel: RouteObject[] = [
  {
    path: '/pytest/advanced/performance-and-parallel/parallel-xdist',
    element: <ParallelXdist />,
  },
  {
    path: '/pytest/advanced/performance-and-parallel/caching-and-reruns',
    element: <CachingAndReruns />,
  },
];

export default PerformanceAndParallel;
