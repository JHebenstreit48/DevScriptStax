import type { Subpage } from '@/types/navigation';

import ArchitecturePatterns from '@/navigation/individual/modularized/FrontEnd/Redux/Advanced/architecturePatterns';
import Performance from '@/navigation/individual/modularized/FrontEnd/Redux/Advanced/performance';
import PersistenceSync from '@/navigation/individual/modularized/FrontEnd/Redux/Advanced/persistenceSync';
import BestPractices from '@/navigation/individual/modularized/FrontEnd/Redux/Advanced/bestPractices';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    ArchitecturePatterns,
    Performance,
    PersistenceSync,
    BestPractices,
  ],
};

export default Advanced;
