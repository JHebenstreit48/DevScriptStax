import type { Subpage } from '@/types/navigation';

import Performance from '@/navigation/individual/modularized/toolsAndTesting/Tools/DevTools/Chrome/Advanced/performance';
import Memory from '@/navigation/individual/modularized/toolsAndTesting/Tools/DevTools/Chrome/Advanced/memory';
import CoverageAndAudits from '@/navigation/individual/modularized/toolsAndTesting/Tools/DevTools/Chrome/Advanced/coverageAndAudits';
import DebugWorkflow from '@/navigation/individual/modularized/toolsAndTesting/Tools/DevTools/Chrome/Advanced/debugWorkflow';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Performance,
    Memory,
    CoverageAndAudits,
    DebugWorkflow,
  ],
};

export default Advanced;
