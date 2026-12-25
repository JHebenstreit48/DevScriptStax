import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Distributions = lazy(() => import('@/pages/mainTabs/Languages/Python/Advanced/Packaging/Distributions'));
const Publishing = lazy(() => import('@/pages/mainTabs/Languages/Python/Advanced/Packaging/Publishing'));

const Packaging: RouteObject[] = [
  {
    path: '/languages/python/advanced/packaging/distributions',
    element: <Distributions />,
  },
  {
    path: '/languages/python/advanced/packaging/publishing',
    element: <Publishing />,
  },
];

export default Packaging;
