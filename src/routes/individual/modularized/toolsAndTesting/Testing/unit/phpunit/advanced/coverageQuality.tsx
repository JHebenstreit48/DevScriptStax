import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const CodeCoverage = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/phpunit/advanced/coverageQuality/codeCoverage'));
const RiskyIncomplete = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/phpunit/advanced/coverageQuality/riskyIncomplete'));

const CoverageQuality: RouteObject[] = [
  {
    path: '/testing/unit/phpunit/advanced/coverage-quality/code-coverage',
    element: <CodeCoverage />,
  },
  {
    path: '/testing/unit/phpunit/advanced/coverage-quality/risky-incomplete',
    element: <RiskyIncomplete />,
  },
];

export default CoverageQuality;
