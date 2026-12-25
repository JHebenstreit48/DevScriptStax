import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Introduction = lazy(() => import('@/pages/mainTabs/FrontEnd/React/Basics/Fundamentals/Introduction'));
const HistoryAndEvolution = lazy(() => import('@/pages/mainTabs/FrontEnd/React/Basics/Fundamentals/HistoryAndEvolution'));

const Fundamentals: RouteObject[] = [
  {
    path: '/react/basics/fundamentals/introduction',
    element: <Introduction />,
  },
  {
    path: '/react/basics/fundamentals/history',
    element: <HistoryAndEvolution />,
  },
];

export default Fundamentals;