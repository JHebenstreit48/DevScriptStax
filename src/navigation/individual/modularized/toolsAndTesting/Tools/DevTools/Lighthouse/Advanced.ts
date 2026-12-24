import type { Subpage } from '@/types/navigation';

import AutomationAndCI from '@/navigation/individual/modularized/toolsAndTesting/Tools/DevTools/Lighthouse/Advanced/automationAndCI';
import PerformanceEngineering from '@/navigation/individual/modularized/toolsAndTesting/Tools/DevTools/Lighthouse/Advanced/performanceEngineering';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    AutomationAndCI,
    PerformanceEngineering,
  ],
};

export default Advanced;
