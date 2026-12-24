import type { Subpage } from '@/types/navigation';

import OrbsAndReuse from '@/navigation/individual/modularized/toolsAndTesting/Tools/CICD/CircleCI/Advanced/orbsAndReuse';
import RunnersAndExecutors from '@/navigation/individual/modularized/toolsAndTesting/Tools/CICD/CircleCI/Advanced/runnersAndExecutors';
import PerformanceAndScale from '@/navigation/individual/modularized/toolsAndTesting/Tools/CICD/CircleCI/Advanced/performanceAndScale';
import Security from '@/navigation/individual/modularized/toolsAndTesting/Tools/CICD/CircleCI/Advanced/security';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    OrbsAndReuse,
    RunnersAndExecutors,
    PerformanceAndScale,
    Security,
  ],
};

export default Advanced;
