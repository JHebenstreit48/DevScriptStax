import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Introduction = lazy(() => import('@/pages/mainTabs/BackEnd/Frameworks/websockets/basics/fundamentals/introduction'));
const WebSocketsVsHTTP = lazy(() => import('@/pages/mainTabs/BackEnd/Frameworks/websockets/basics/fundamentals/websocketsVsHTTP'));
const HowItWorks = lazy(() => import('@/pages/mainTabs/BackEnd/Frameworks/websockets/basics/fundamentals/howItWorks'));
const APIBasics = lazy(() => import('@/pages/mainTabs/BackEnd/Frameworks/websockets/basics/fundamentals/apiBasics'));

const Fundamentals: RouteObject[] = [
  {
    path: '/frameworks/websockets/basics/fundamentals/introduction',
    element: <Introduction />,
  },
  {
    path: '/frameworks/websockets/basics/fundamentals/websockets-vs-http',
    element: <WebSocketsVsHTTP />,
  },
  {
    path: '/frameworks/websockets/basics/fundamentals/how-it-works',
    element: <HowItWorks />,
  },
  {
    path: '/frameworks/websockets/basics/fundamentals/api-basics',
    element: <APIBasics />,
  },
];

export default Fundamentals;
