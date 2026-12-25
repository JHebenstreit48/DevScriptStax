import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const JavaScript = lazy(() => import('@/pages/mainTabs/BackEnd/Frameworks/websockets/basics/implementation/javascript'));
const WebSocketsInNodeJs = lazy(() => import('@/pages/mainTabs/BackEnd/Frameworks/websockets/basics/implementation/websocketsInNodeJs'));
const Python = lazy(() => import('@/pages/mainTabs/BackEnd/Frameworks/websockets/basics/implementation/python'));
const Java = lazy(() => import('@/pages/mainTabs/BackEnd/Frameworks/websockets/basics/implementation/java'));

const Implementation: RouteObject[] = [
  {
    path: '/frameworks/websockets/basics/implementation/javascript',
    element: <JavaScript />,
  },
  {
    path: '/frameworks/websockets/basics/implementation/nodejs',
    element: <WebSocketsInNodeJs />,
  },
  {
    path: '/frameworks/websockets/basics/implementation/python',
    element: <Python />,
  },
  {
    path: '/frameworks/websockets/basics/implementation/java',
    element: <Java />,
  },
];

export default Implementation;
