import type { Subpage } from '@/types/navigation';

import Performance from '@/navigation/individual/modularized/toolsAndTesting/Tools/DevTools/Safari/Advanced/performance';
import Memory from '@/navigation/individual/modularized/toolsAndTesting/Tools/DevTools/Safari/Advanced/memory';
import NetworkAndCoverage from '@/navigation/individual/modularized/toolsAndTesting/Tools/DevTools/Safari/Advanced/networkAndCoverage';
import RemoteAndAutomation from '@/navigation/individual/modularized/toolsAndTesting/Tools/DevTools/Safari/Advanced/remoteAndAutomation';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Performance,
    Memory,
    NetworkAndCoverage,
    RemoteAndAutomation,
  ],
};

export default Advanced;
