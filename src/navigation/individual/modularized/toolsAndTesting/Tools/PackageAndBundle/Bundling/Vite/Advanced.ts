import type { Subpage } from '@/types/navigation';

import BuildAndOptimize from '@/navigation/individual/modularized/toolsAndTesting/Tools/PackageAndBundle/Bundling/Vite/Advanced/buildAndOptimize';
import EnvAndModes from '@/navigation/individual/modularized/toolsAndTesting/Tools/PackageAndBundle/Bundling/Vite/Advanced/envAndModes';
import Plugins from '@/navigation/individual/modularized/toolsAndTesting/Tools/PackageAndBundle/Bundling/Vite/Advanced/plugins';
import SSRAndLibraries from '@/navigation/individual/modularized/toolsAndTesting/Tools/PackageAndBundle/Bundling/Vite/Advanced/ssrAndLibraries';
import Performance from '@/navigation/individual/modularized/toolsAndTesting/Tools/PackageAndBundle/Bundling/Vite/Advanced/performance';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    BuildAndOptimize,
    EnvAndModes,
    Plugins,
    SSRAndLibraries,
    Performance,
  ],
};

export default Advanced;
