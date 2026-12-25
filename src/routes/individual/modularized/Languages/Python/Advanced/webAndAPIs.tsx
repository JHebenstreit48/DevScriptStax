import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const APIRequests = lazy(() => import('@/pages/mainTabs/Languages/Python/Advanced/webAndAPIs/apiRequests'));
const WebScraping = lazy(() => import('@/pages/mainTabs/Languages/Python/Advanced/webAndAPIs/webScraping'));

const WebAndAPIs: RouteObject[] = [
  {
    path: '/languages/python/advanced/web-and-apis/api-requests',
    element: <APIRequests />,
  },
  {
    path: '/languages/python/advanced/web-and-apis/web-scraping',
    element: <WebScraping />,
  },
];

export default WebAndAPIs;
