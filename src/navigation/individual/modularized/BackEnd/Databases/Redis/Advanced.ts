import type { Subpage } from '@/types/navigation';

import Persistence from '@/navigation/individual/modularized/BackEnd/Databases/Redis/Advanced/persistence';
import PerformanceAndMemory from '@/navigation/individual/modularized/BackEnd/Databases/Redis/Advanced/performanceAndMemory';
import ClusteringAndHA from '@/navigation/individual/modularized/BackEnd/Databases/Redis/Advanced/clusteringAndHA';
import MessagingAndStreams from '@/navigation/individual/modularized/BackEnd/Databases/Redis/Advanced/messagingAndStreams';
import SecurityAndOps from '@/navigation/individual/modularized/BackEnd/Databases/Redis/Advanced/securityAndOps';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Persistence,
    PerformanceAndMemory,
    ClusteringAndHA,
    MessagingAndStreams,
    SecurityAndOps,
  ],
};

export default Advanced;
