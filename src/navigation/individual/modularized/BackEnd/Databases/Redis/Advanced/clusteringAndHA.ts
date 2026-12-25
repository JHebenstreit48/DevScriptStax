import type { Subpage } from '@/types/navigation';

const ClusteringAndHA: Subpage = {
  name: 'Clustering & HA',
  subpages: [
    {
      name: 'Replication',
      path: '/redis/advanced/clustering-and-ha/replication',
    },
    {
      name: 'Sentinel',
      path: '/redis/advanced/clustering-and-ha/sentinel',
    },
    {
      name: 'Redis Cluster & Sharding',
      path: '/redis/advanced/clustering-and-ha/redis-cluster-and-sharding',
    },
  ],
};

export default ClusteringAndHA;
