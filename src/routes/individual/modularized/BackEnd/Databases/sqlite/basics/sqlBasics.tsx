import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const DataTypes = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/sqlite/basics/sqlBasics/dataTypes'));
const TablesAndSchema = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/sqlite/basics/sqlBasics/tablesAndSchema'));
const CRUD = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/sqlite/basics/sqlBasics/crud'));
const FilteringAndSorting = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/sqlite/basics/sqlBasics/filteringAndSorting'));
const JoinsIntro = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/sqlite/basics/sqlBasics/joinsIntro'));

const SqlBasics: RouteObject[] = [
  {
    path: '/sqlite/basics/sql-basics/data-types',
    element: <DataTypes />,
  },
  {
    path: '/sqlite/basics/sql-basics/tables-and-schema',
    element: <TablesAndSchema />,
  },
  {
    path: '/sqlite/basics/sql-basics/crud',
    element: <CRUD />,
  },
  {
    path: '/sqlite/basics/sql-basics/filtering-and-sorting',
    element: <FilteringAndSorting />,
  },
  {
    path: '/sqlite/basics/sql-basics/joins-intro',
    element: <JoinsIntro />,
  },
];

export default SqlBasics;
