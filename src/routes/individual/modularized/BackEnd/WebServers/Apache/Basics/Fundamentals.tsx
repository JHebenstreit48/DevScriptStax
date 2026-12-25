import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Introduction = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/Apache/Basics/Fundamentals/Introduction'));
const HowApacheWorks = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/Apache/Basics/Fundamentals/HowApacheWorks'));
const ApacheVsNginx = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/Apache/Basics/Fundamentals/ApacheVsNginx'));
const CommonUseCases = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/Apache/Basics/Fundamentals/CommonUseCases'));

const Fundamentals: RouteObject[] = [
  {
    path: '/apache/basics/fundamentals/introduction',
    element: <Introduction />,
  },
  {
    path: '/apache/basics/fundamentals/how-apache-works',
    element: <HowApacheWorks />,
  },
  {
    path: '/apache/basics/fundamentals/apache-vs-nginx',
    element: <ApacheVsNginx />,
  },
  {
    path: '/apache/basics/fundamentals/common-use-cases',
    element: <CommonUseCases />,
  },
];

export default Fundamentals;
