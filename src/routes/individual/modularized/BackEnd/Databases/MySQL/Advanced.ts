import { RouteObject } from 'react-router-dom';

import IndexesOptimization from '@/routes/individual/modularized/BackEnd/Databases/MySQL/Advanced/indexesOptimization';
import TransactionsConcurrency from '@/routes/individual/modularized/BackEnd/Databases/MySQL/Advanced/transactionsConcurrency';
import StoredPrograms from '@/routes/individual/modularized/BackEnd/Databases/MySQL/Advanced/storedPrograms';
import ReplicationHA from '@/routes/individual/modularized/BackEnd/Databases/MySQL/Advanced/replicationHA';
import SecurityAdmin from '@/routes/individual/modularized/BackEnd/Databases/MySQL/Advanced/securityAdmin';

const Advanced: RouteObject[] = [
  ...IndexesOptimization,
  ...TransactionsConcurrency,
  ...StoredPrograms,
  ...ReplicationHA,
  ...SecurityAdmin,
];

export default Advanced;
