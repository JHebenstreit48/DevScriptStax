import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Sqlite3CLI = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/sqlite/basics/using/sqlite3CLI'));
const Python = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/sqlite/basics/using/python'));
const NodeJs = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/sqlite/basics/using/nodeJs'));

const Using: RouteObject[] = [
  {
    path: '/sqlite/basics/using/sqlite3-cli',
    element: <Sqlite3CLI />,
  },
  {
    path: '/sqlite/basics/using/python',
    element: <Python />,
  },
  {
    path: '/sqlite/basics/using/nodejs',
    element: <NodeJs />,
  },
];

export default Using;
