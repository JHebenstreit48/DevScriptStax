import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Optimization = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/rspec/advanced/performance/optimization'));
const ParallelTesting = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/rspec/advanced/performance/parallelTesting'));

const Performance: RouteObject[] = [
  {
    path: '/testing/unit/rspec/advanced/performance/optimization',
    element: <Optimization />,
  },
  {
    path: '/testing/unit/rspec/advanced/performance/parallel-testing',
    element: <ParallelTesting />,
  },
];

export default Performance;
