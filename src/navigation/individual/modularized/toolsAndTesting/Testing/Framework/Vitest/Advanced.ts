import type { Subpage } from '@/types/navigation';

import CoverageSnapshots from '@/navigation/individual/modularized/toolsAndTesting/Testing/Framework/Vitest/Advanced/coverageSnapshots';
import ViteModules from '@/navigation/individual/modularized/toolsAndTesting/Testing/Framework/Vitest/Advanced/viteModules';
import WatchPerf from '@/navigation/individual/modularized/toolsAndTesting/Testing/Framework/Vitest/Advanced/watchPerf';
import CIDebug from '@/navigation/individual/modularized/toolsAndTesting/Testing/Framework/Vitest/Advanced/ciDebug';
import FrameworkIntegrations from '@/navigation/individual/modularized/toolsAndTesting/Testing/Framework/Vitest/Advanced/frameworkIntegrations';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    CoverageSnapshots,
    ViteModules,
    WatchPerf,
    CIDebug,
    FrameworkIntegrations,
  ],
};

export default Advanced;
