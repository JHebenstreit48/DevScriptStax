import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const CoveragePytestCov = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/pytest/advanced/coverageAndQuality/coveragePytestCov'));
const BestPractices = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/unit/pytest/advanced/coverageAndQuality/bestPractices'));

const CoverageAndQuality: RouteObject[] = [
  {
    path: '/pytest/advanced/coverage-and-quality/coverage-pytest-cov',
    element: <CoveragePytestCov />,
  },
  {
    path: '/pytest/advanced/coverage-and-quality/best-practices',
    element: <BestPractices />,
  },
];

export default CoverageAndQuality;
