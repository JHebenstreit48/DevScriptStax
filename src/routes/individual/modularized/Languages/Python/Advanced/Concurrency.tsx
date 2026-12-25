import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Multithreading = lazy(() => import('@/pages/mainTabs/Languages/Python/Advanced/Concurrency/Multithreading'));
const Multiprocessing = lazy(() => import('@/pages/mainTabs/Languages/Python/Advanced/Concurrency/Multiprocessing'));
const AsyncioPatterns = lazy(() => import('@/pages/mainTabs/Languages/Python/Advanced/Concurrency/AsyncioPatterns'));

const Concurrency: RouteObject[] = [
  {
    path: '/languages/python/advanced/concurrency/multithreading',
    element: <Multithreading />,
  },
  {
    path: '/languages/python/advanced/concurrency/multiprocessing',
    element: <Multiprocessing />,
  },
  {
    path: '/languages/python/advanced/concurrency/async-await-and-asyncio',
    element: <AsyncioPatterns />,
  },
];

export default Concurrency;
