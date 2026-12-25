import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Introduction = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/sqlite/basics/fundamentals/introduction'));
const InstallSetup = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/sqlite/basics/fundamentals/installSetup'));
const WhySQLite = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/sqlite/basics/fundamentals/whySQLite'));

const Fundamentals: RouteObject[] = [
  {
    path: '/sqlite/basics/fundamentals/introduction',
    element: <Introduction />,
  },
  {
    path: '/sqlite/basics/fundamentals/install-setup',
    element: <InstallSetup />,
  },
  {
    path: '/sqlite/basics/fundamentals/why-sqlite',
    element: <WhySQLite />,
  },
];

export default Fundamentals;
