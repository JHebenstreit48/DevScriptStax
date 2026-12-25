import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Chat = lazy(() => import('@/pages/mainTabs/BackEnd/Frameworks/websockets/advanced/useCases/chat'));
const Notifications = lazy(() => import('@/pages/mainTabs/BackEnd/Frameworks/websockets/advanced/useCases/notifications'));
const CollaborativeEditing = lazy(() => import('@/pages/mainTabs/BackEnd/Frameworks/websockets/advanced/useCases/collaborativeEditing'));
const LiveData = lazy(() => import('@/pages/mainTabs/BackEnd/Frameworks/websockets/advanced/useCases/liveData'));

const UseCases: RouteObject[] = [
  {
    path: '/frameworks/websockets/advanced/use-cases/chat',
    element: <Chat />,
  },
  {
    path: '/frameworks/websockets/advanced/use-cases/notifications',
    element: <Notifications />,
  },
  {
    path: '/frameworks/websockets/advanced/use-cases/collaboration',
    element: <CollaborativeEditing />,
  },
  {
    path: '/frameworks/websockets/advanced/use-cases/live-data',
    element: <LiveData />,
  },
];

export default UseCases;
