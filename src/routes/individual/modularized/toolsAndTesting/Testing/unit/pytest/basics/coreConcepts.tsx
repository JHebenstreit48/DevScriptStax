import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Assertions = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/pytest/basics/coreConcepts/assertions'));
const FixturesBasics = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/pytest/basics/coreConcepts/fixturesBasics'));

const CoreConcepts: RouteObject[] = [
  {
    path: '/pytest/basics/core-concepts/assertions',
    element: <Assertions />,
  },
  {
    path: '/pytest/basics/core-concepts/fixtures-basics',
    element: <FixturesBasics />,
  },
];

export default CoreConcepts;
