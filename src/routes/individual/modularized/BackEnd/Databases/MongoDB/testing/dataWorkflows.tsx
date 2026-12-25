import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const FixturesAndSeeding = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/MongoDB/testing/dataWorkflows/fixturesAndSeeding'));
const LoadStress = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/MongoDB/testing/dataWorkflows/loadStress'));

const DataWorkflows: RouteObject[] = [
  {
    path: '/mongodb/testing/data-workflows/fixtures-and-seeding',
    element: <FixturesAndSeeding />,
  },
  {
    path: '/mongodb/testing/data-workflows/load-stress',
    element: <LoadStress />,
  },
];

export default DataWorkflows;
