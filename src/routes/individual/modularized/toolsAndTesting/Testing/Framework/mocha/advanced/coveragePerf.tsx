import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const IstanbulNyc = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/mocha/advanced/coveragePerf/istanbulNyc'));
const Performance = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/mocha/advanced/coveragePerf/performance'));

const CoveragePerf: RouteObject[] = [
  {
    path: '/testing/framework/mocha/advanced/coverage-perf/istanbul-nyc',
    element: <IstanbulNyc />,
  },
  {
    path: '/testing/framework/mocha/advanced/coverage-perf/performance',
    element: <Performance />,
  },
];

export default CoveragePerf;
