import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Introduction = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/CoreConcepts/Basics/Fundamentals/Introduction'));
const TypesOfServers = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/CoreConcepts/Basics/Fundamentals/TypesOfServers'));
const WebVsAppServers = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/CoreConcepts/Basics/Fundamentals/WebVsAppServers'));
const ClientServerModel = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/CoreConcepts/Basics/Fundamentals/ClientServerModel'));
const StaticVsDynamicContent = lazy(() => import('@/pages/mainTabs/BackEnd/WebServers/CoreConcepts/Basics/Fundamentals/StaticVsDynamicContent'));

const Fundamentals: RouteObject[] = [
  {
    path: '/core-concepts/basics/fundamentals/introduction',
    element: <Introduction />,
  },
  {
    path: '/core-concepts/basics/fundamentals/types-of-servers',
    element: <TypesOfServers />,
  },
  {
    path: '/core-concepts/basics/fundamentals/web-vs-app-servers',
    element: <WebVsAppServers />,
  },
  {
    path: '/core-concepts/basics/fundamentals/client-server-model',
    element: <ClientServerModel />,
  },
  {
    path: '/core-concepts/basics/fundamentals/static-vs-dynamic-content',
    element: <StaticVsDynamicContent />,
  },
];

export default Fundamentals;
