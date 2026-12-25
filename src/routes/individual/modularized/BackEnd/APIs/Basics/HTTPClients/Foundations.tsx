import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Introduction = lazy(() => import('@/pages/mainTabs/BackEnd/APIs/Basics/HTTPClients/Foundations/Introduction'));
const PromisesResponseHandling = lazy(() => import('@/pages/mainTabs/BackEnd/APIs/Basics/HTTPClients/Foundations/promisesResponseHandling'));

const Foundations: RouteObject[] = [
  {
    path: '/apis/basics/http-clients/foundations/introduction',
    element: <Introduction />,
  },
  {
    path: '/apis/basics/http-clients/foundations/promises-response-handling',
    element: <PromisesResponseHandling />,
  },
];

export default Foundations;