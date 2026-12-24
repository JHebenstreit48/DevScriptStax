import type { Subpage } from '@/types/navigation';

const ReplicationHA: Subpage = {
  name: 'Replication & HA',
  subpages: [
    {
      name: 'Replication Basics',
      path: '/mysql/advanced/replication-ha/replication-basics',
    },
    {
      name: 'Topologies',
      path: '/mysql/advanced/replication-ha/topologies',
    },
    {
      name: 'Backup & Restore',
      path: '/mysql/advanced/replication-ha/backup-restore',
    },
  ],
};

export default ReplicationHA;
