import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const FTS5 = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/sqlite/advanced/extensions/fts5'));
const JSON1 = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/sqlite/advanced/extensions/json1'));
const RTree = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/sqlite/advanced/extensions/rTree'));

const Extensions: RouteObject[] = [
  {
    path: '/sqlite/advanced/extensions/fts5',
    element: <FTS5 />,
  },
  {
    path: '/sqlite/advanced/extensions/json1',
    element: <JSON1 />,
  },
  {
    path: '/sqlite/advanced/extensions/rtree',
    element: <RTree />,
  },
];

export default Extensions;
