import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const IndexBasics = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/sqlite/advanced/indexesAndPlanning/indexBasics'));
const EXPLAINAndPlanner = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/sqlite/advanced/indexesAndPlanning/explainAndPlanner'));
const ANALYZEAndStats = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/sqlite/advanced/indexesAndPlanning/analyzeAndStats'));

const IndexesAndPlanning: RouteObject[] = [
  {
    path: '/sqlite/advanced/indexes-and-planning/index-basics',
    element: <IndexBasics />,
  },
  {
    path: '/sqlite/advanced/indexes-and-planning/explain-and-planner',
    element: <EXPLAINAndPlanner />,
  },
  {
    path: '/sqlite/advanced/indexes-and-planning/analyze-and-stats',
    element: <ANALYZEAndStats />,
  },
];

export default IndexesAndPlanning;
