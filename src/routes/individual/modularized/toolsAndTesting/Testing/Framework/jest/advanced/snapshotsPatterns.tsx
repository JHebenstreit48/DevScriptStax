import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const SnapshotTesting = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/jest/advanced/snapshotsPatterns/snapshotTesting'));
const BestPractices = lazy(() => import('@/pages/mainTabs/toolsAndTesting/Testing/framework/jest/advanced/snapshotsPatterns/bestPractices'));

const SnapshotsPatterns: RouteObject[] = [
  {
    path: '/testing/framework/jest/advanced/snapshots-patterns/snapshot-testing',
    element: <SnapshotTesting />,
  },
  {
    path: '/testing/framework/jest/advanced/snapshots-patterns/best-practices',
    element: <BestPractices />,
  },
];

export default SnapshotsPatterns;
