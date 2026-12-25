import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const SetUpTearDown = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/phpunit/advanced/fixturesLifecycle/setupTearDown'));
const TestCasePatterns = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/phpunit/advanced/fixturesLifecycle/testcasePatterns'));

const FixturesLifecycle: RouteObject[] = [
  {
    path: '/testing/unit/phpunit/advanced/fixtures-lifecycle/setup-teardown',
    element: <SetUpTearDown />,
  },
  {
    path: '/testing/unit/phpunit/advanced/fixtures-lifecycle/testcase-patterns',
    element: <TestCasePatterns />,
  },
];

export default FixturesLifecycle;
