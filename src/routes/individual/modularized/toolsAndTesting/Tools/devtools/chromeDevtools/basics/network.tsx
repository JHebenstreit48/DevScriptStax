import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const RequestsAndThrottling = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/devtools/chromeDevtools/basics/network/requestsAndThrottling'));
const CachingAndStorage = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Tools/devtools/chromeDevtools/basics/network/cachingAndStorage'));

const Network: RouteObject[] = [
  {
    path: '/chrome-devtools/basics/network/requests-and-throttling',
    element: <RequestsAndThrottling />,
  },
  {
    path: '/chrome-devtools/basics/network/caching-and-storage',
    element: <CachingAndStorage />,
  },
];

export default Network;
