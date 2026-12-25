import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const HeapAndLeaks = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/devtools/chromeDevtools/advanced/memory/heapAndLeaks'));
const AllocationTimeline = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/devtools/chromeDevtools/advanced/memory/allocationTimeline'));

const Memory: RouteObject[] = [
  {
    path: '/chrome-devtools/advanced/memory/heap-and-leaks',
    element: <HeapAndLeaks />,
  },
  {
    path: '/chrome-devtools/advanced/memory/allocation-timeline',
    element: <AllocationTimeline />,
  },
];

export default Memory;
