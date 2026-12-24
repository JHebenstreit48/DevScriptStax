import type { Subpage } from '@/types/navigation';

import Architecture from '@/navigation/individual/modularized/BackEnd/Stacks/MERN/Advanced/architecture';
import Security from '@/navigation/individual/modularized/BackEnd/Stacks/MERN/Advanced/security';
import Performance from '@/navigation/individual/modularized/BackEnd/Stacks/MERN/Advanced/performance';
import RealtimeAndFiles from '@/navigation/individual/modularized/BackEnd/Stacks/MERN/Advanced/realtimeAndFiles';
import CICDAndOps from '@/navigation/individual/modularized/BackEnd/Stacks/MERN/Advanced/ciCDAndOps';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Architecture,
    Security,
    Performance,
    RealtimeAndFiles,
    CICDAndOps,
  ],
};

export default Advanced;
