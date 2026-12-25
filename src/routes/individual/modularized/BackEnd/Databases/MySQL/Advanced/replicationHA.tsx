import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const ReplicationBasics = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/MySQL/Advanced/replicationHA/replicationBasics'));
const Topologies = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/MySQL/Advanced/replicationHA/topologies'));
const BackupRestore = lazy(() => import('@/pages/mainTabs/BackEnd/Databases/MySQL/Advanced/replicationHA/backupRestore'));

const ReplicationHA: RouteObject[] = [
  {
    path: '/mysql/advanced/replication-ha/replication-basics',
    element: <ReplicationBasics />,
  },
  {
    path: '/mysql/advanced/replication-ha/topologies',
    element: <Topologies />,
  },
  {
    path: '/mysql/advanced/replication-ha/backup-restore',
    element: <BackupRestore />,
  },
];

export default ReplicationHA;
