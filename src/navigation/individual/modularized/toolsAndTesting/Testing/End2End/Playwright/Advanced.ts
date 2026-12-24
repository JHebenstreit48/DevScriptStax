import type { Subpage } from '@/types/navigation';

import ParallelismProjects from '@/navigation/individual/modularized/toolsAndTesting/Testing/End2End/Playwright/Advanced/parallelismProjects';
import VisualPerf from '@/navigation/individual/modularized/toolsAndTesting/Testing/End2End/Playwright/Advanced/visualPerf';
import CIDebug from '@/navigation/individual/modularized/toolsAndTesting/Testing/End2End/Playwright/Advanced/ciDebug';
import Patterns from '@/navigation/individual/modularized/toolsAndTesting/Testing/End2End/Playwright/Advanced/patterns';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    ParallelismProjects,
    VisualPerf,
    CIDebug,
    Patterns,
  ],
};

export default Advanced;
