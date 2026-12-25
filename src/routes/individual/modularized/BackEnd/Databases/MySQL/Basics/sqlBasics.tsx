import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const DataTypes = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/MySQL/Basics/sqlBasics/dataTypes'));
const Tables = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/MySQL/Basics/sqlBasics/tables'));
const CRUD = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/MySQL/Basics/sqlBasics/crud'));

const SqlBasics: RouteObject[] = [
  {
    path: '/mysql/basics/sql-basics/data-types',
    element: <DataTypes />,
  },
  {
    path: '/mysql/basics/sql-basics/tables',
    element: <Tables />,
  },
  {
    path: '/mysql/basics/sql-basics/crud',
    element: <CRUD />,
  },
];

export default SqlBasics;
