import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const IndexBasics = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/MySQL/Advanced/indexesOptimization/indexBasics'));
const ManagingIndexes = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/MySQL/Advanced/indexesOptimization/managingIndexes'));
const EXPLAINPlans = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/MySQL/Advanced/indexesOptimization/explainPlans'));
const QueryTuning = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/MySQL/Advanced/indexesOptimization/queryTuning'));

const IndexesOptimization: RouteObject[] = [
  {
    path: '/mysql/advanced/indexes-optimization/index-basics',
    element: <IndexBasics />,
  },
  {
    path: '/mysql/advanced/indexes-optimization/managing-indexes',
    element: <ManagingIndexes />,
  },
  {
    path: '/mysql/advanced/indexes-optimization/explain-plans',
    element: <EXPLAINPlans />,
  },
  {
    path: '/mysql/advanced/indexes-optimization/query-tuning',
    element: <QueryTuning />,
  },
];

export default IndexesOptimization;
