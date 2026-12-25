import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const Coverage = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/vitest/advanced/coverageSnapshots/coverage'));
const Snapshots = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/vitest/advanced/coverageSnapshots/snapshots'));

const CoverageSnapshots: RouteObject[] = [
  {
    path: '/testing/framework/vitest/advanced/coverage-snapshots/coverage',
    element: <Coverage />,
  },
  {
    path: '/testing/framework/vitest/advanced/coverage-snapshots/snapshots',
    element: <Snapshots />,
  },
];

export default CoverageSnapshots;
