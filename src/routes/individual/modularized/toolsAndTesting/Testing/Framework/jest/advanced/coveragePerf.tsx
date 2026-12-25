import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const CodeCoverage = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/jest/advanced/coveragePerf/codeCoverage'));
const Performance = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/jest/advanced/coveragePerf/performance'));

const CoveragePerf: RouteObject[] = [
  {
    path: '/testing/framework/jest/advanced/coverage-perf/code-coverage',
    element: <CodeCoverage />,
  },
  {
    path: '/testing/framework/jest/advanced/coverage-perf/performance',
    element: <Performance />,
  },
];

export default CoveragePerf;
