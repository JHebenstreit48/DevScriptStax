import type { Subpage } from '@/types/navigation';

import IndexesOptimization from '@/navigation/individual/modularized/BackEnd/Databases/MySQL/Advanced/indexesOptimization';
import TransactionsConcurrency from '@/navigation/individual/modularized/BackEnd/Databases/MySQL/Advanced/transactionsConcurrency';
import StoredPrograms from '@/navigation/individual/modularized/BackEnd/Databases/MySQL/Advanced/storedPrograms';
import ReplicationHA from '@/navigation/individual/modularized/BackEnd/Databases/MySQL/Advanced/replicationHA';
import SecurityAdmin from '@/navigation/individual/modularized/BackEnd/Databases/MySQL/Advanced/securityAdmin';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    IndexesOptimization,
    TransactionsConcurrency,
    StoredPrograms,
    ReplicationHA,
    SecurityAdmin,
  ],
};

export default Advanced;
