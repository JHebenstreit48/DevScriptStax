import { RouteObject } from 'react-router-dom';

import StorageAndJournaling from '@/routes/individual/modularized/BackEnd/Databases/sqlite/advanced/storageAndJournaling';
import IndexesAndPlanning from '@/routes/individual/modularized/BackEnd/Databases/sqlite/advanced/indexesAndPlanning';
import Extensions from '@/routes/individual/modularized/BackEnd/Databases/sqlite/advanced/extensions';
import PerformanceAndOps from '@/routes/individual/modularized/BackEnd/Databases/sqlite/advanced/performanceAndOps';

const Advanced: RouteObject[] = [
  ...StorageAndJournaling,
  ...IndexesAndPlanning,
  ...Extensions,
  ...PerformanceAndOps,
];

export default Advanced;
