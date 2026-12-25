import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Introduction = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/MongoDB/testing/strategies/introduction'));
const CI = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/MongoDB/testing/strategies/ci'));

const Strategies: RouteObject[] = [
  {
    path: '/mongodb/testing/strategies/introduction',
    element: <Introduction />,
  },
  {
    path: '/mongodb/testing/strategies/ci',
    element: <CI />,
  },
];

export default Strategies;
