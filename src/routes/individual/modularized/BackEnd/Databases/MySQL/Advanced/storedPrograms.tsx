import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const StoredProcedures = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/MySQL/Advanced/storedPrograms/storedProcedures'));
const Functions = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/MySQL/Advanced/storedPrograms/functions'));
const Triggers = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/MySQL/Advanced/storedPrograms/triggers'));
const Events = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/MySQL/Advanced/storedPrograms/events'));

const StoredPrograms: RouteObject[] = [
  {
    path: '/mysql/advanced/stored-programs/stored-procedures',
    element: <StoredProcedures />,
  },
  {
    path: '/mysql/advanced/stored-programs/functions',
    element: <Functions />,
  },
  {
    path: '/mysql/advanced/stored-programs/triggers',
    element: <Triggers />,
  },
  {
    path: '/mysql/advanced/stored-programs/events',
    element: <Events />,
  },
];

export default StoredPrograms;
