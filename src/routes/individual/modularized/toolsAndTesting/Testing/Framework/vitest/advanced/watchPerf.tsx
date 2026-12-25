import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const WatchFilters = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/vitest/advanced/watchPerf/watchFilters'));
const Performance = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/vitest/advanced/watchPerf/performance'));

const WatchPerf: RouteObject[] = [
  {
    path: '/testing/framework/vitest/advanced/watch-perf/watch-filters',
    element: <WatchFilters />,
  },
  {
    path: '/testing/framework/vitest/advanced/watch-perf/performance',
    element: <Performance />,
  },
];

export default WatchPerf;
