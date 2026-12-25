import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const FilteringSorting = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/MySQL/Basics/querying/filteringSorting'));
const AggregationsGROUPBY = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/MySQL/Basics/querying/aggregationsGROUPBY'));

const Querying: RouteObject[] = [
  {
    path: '/mysql/basics/querying/filtering-sorting',
    element: <FilteringSorting />,
  },
  {
    path: '/mysql/basics/querying/aggregations-group-by',
    element: <AggregationsGROUPBY />,
  },
];

export default Querying;
