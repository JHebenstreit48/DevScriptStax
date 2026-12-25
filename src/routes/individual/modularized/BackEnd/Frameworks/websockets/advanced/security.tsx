import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const BestPractices = lazy(() => import('@/pages/mainTabs/BackEnd/Frameworks/websockets/advanced/security/bestPractices'));
const Authentication = lazy(() => import('@/pages/mainTabs/BackEnd/Frameworks/websockets/advanced/security/authentication'));
const Scaling = lazy(() => import('@/pages/mainTabs/BackEnd/Frameworks/websockets/advanced/security/scaling'));
const ErrorHandling = lazy(() => import('@/pages/mainTabs/BackEnd/Frameworks/websockets/advanced/security/errorHandling'));

const Security: RouteObject[] = [
  {
    path: '/frameworks/websockets/advanced/security/best-practices',
    element: <BestPractices />,
  },
  {
    path: '/frameworks/websockets/advanced/security/authentication',
    element: <Authentication />,
  },
  {
    path: '/frameworks/websockets/advanced/security/scaling',
    element: <Scaling />,
  },
  {
    path: '/frameworks/websockets/advanced/security/error-handling',
    element: <ErrorHandling />,
  },
];

export default Security;
