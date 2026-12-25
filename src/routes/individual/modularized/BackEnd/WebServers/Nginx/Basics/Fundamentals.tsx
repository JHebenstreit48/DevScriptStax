import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Introduction = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/Nginx/Basics/Fundamentals/Introduction'));
const HowNginxWorks = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/Nginx/Basics/Fundamentals/HowNginxWorks'));
const NginxVsApache = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/Nginx/Basics/Fundamentals/NginxVsApache'));
const CommonUseCases = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/Nginx/Basics/Fundamentals/CommonUseCases'));

const Fundamentals: RouteObject[] = [
  {
    path: '/nginx/basics/fundamentals/introduction',
    element: <Introduction />,
  },
  {
    path: '/nginx/basics/fundamentals/how-nginx-works',
    element: <HowNginxWorks />,
  },
  {
    path: '/nginx/basics/fundamentals/nginx-vs-apache',
    element: <NginxVsApache />,
  },
  {
    path: '/nginx/basics/fundamentals/common-use-cases',
    element: <CommonUseCases />,
  },
];

export default Fundamentals;
