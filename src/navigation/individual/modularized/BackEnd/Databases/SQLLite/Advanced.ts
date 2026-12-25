import type { Subpage } from '@/types/navigation';

import StorageAndJournaling from '@/navigation/individual/modularized/BackEnd/Databases/SQLLite/Advanced/storageAndJournaling';
import IndexesAndPlanning from '@/navigation/individual/modularized/BackEnd/Databases/SQLLite/Advanced/indexesAndPlanning';
import Extensions from '@/navigation/individual/modularized/BackEnd/Databases/SQLLite/Advanced/extensions';
import PerformanceAndOps from '@/navigation/individual/modularized/BackEnd/Databases/SQLLite/Advanced/performanceAndOps';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    StorageAndJournaling,
    IndexesAndPlanning,
    Extensions,
    PerformanceAndOps,
  ],
};

export default Advanced;
