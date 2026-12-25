import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const BestPractices = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/phpunit/advanced/patterns/bestPractices'));
const TestOrganization = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/phpunit/advanced/patterns/testOrganization'));

const Patterns: RouteObject[] = [
  {
    path: '/testing/unit/phpunit/advanced/patterns/best-practices',
    element: <BestPractices />,
  },
  {
    path: '/testing/unit/phpunit/advanced/patterns/test-organization',
    element: <TestOrganization />,
  },
];

export default Patterns;
