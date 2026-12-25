import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const MatchersAssertions = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/jest/basics/authoring/matchersAssertions'));
const AsyncTesting = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/jest/basics/authoring/asyncTesting'));

const Authoring: RouteObject[] = [
  {
    path: '/testing/framework/jest/basics/authoring/matchers-assertions',
    element: <MatchersAssertions />,
  },
  {
    path: '/testing/framework/jest/basics/authoring/async-testing',
    element: <AsyncTesting />,
  },
];

export default Authoring;
