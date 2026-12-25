import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const PRAGMAsAndTuning = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/sqlite/advanced/performanceAndOps/pragmasAndTuning'));
const VACUUMAndMaintenance = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/sqlite/advanced/performanceAndOps/vacuumAndMaintenance'));
const BackupAndIntegrity = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/sqlite/advanced/performanceAndOps/backupAndIntegrity'));

const PerformanceAndOps: RouteObject[] = [
  {
    path: '/sqlite/advanced/performance-and-ops/pragmas-and-tuning',
    element: <PRAGMAsAndTuning />,
  },
  {
    path: '/sqlite/advanced/performance-and-ops/vacuum-and-maintenance',
    element: <VACUUMAndMaintenance />,
  },
  {
    path: '/sqlite/advanced/performance-and-ops/backup-and-integrity',
    element: <BackupAndIntegrity />,
  },
];

export default PerformanceAndOps;
