import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const DunderMethods = lazy(() => import('@/pages/mainTabs/Languages/Python/Advanced/DataModel/DunderMethods'));
const IteratorsAndGenerators = lazy(() => import('@/pages/mainTabs/Languages/Python/Advanced/DataModel/IteratorsAndGenerators'));

const DataModel: RouteObject[] = [
  {
    path: '/languages/python/advanced/data-model/dunder-methods',
    element: <DunderMethods />,
  },
  {
    path: '/languages/python/advanced/data-model/iterators-and-generators',
    element: <IteratorsAndGenerators />,
  },
];

export default DataModel;
