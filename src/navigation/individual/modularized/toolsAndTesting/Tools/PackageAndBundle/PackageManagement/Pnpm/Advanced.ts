import type { Subpage } from '@/types/navigation';

import Workspaces from '@/navigation/individual/modularized/toolsAndTesting/Tools/PackageAndBundle/PackageManagement/Pnpm/Advanced/workspaces';
import NodeModules from '@/navigation/individual/modularized/toolsAndTesting/Tools/PackageAndBundle/PackageManagement/Pnpm/Advanced/nodeModules';
import Perf from '@/navigation/individual/modularized/toolsAndTesting/Tools/PackageAndBundle/PackageManagement/Pnpm/Advanced/perf';
import CISecurity from '@/navigation/individual/modularized/toolsAndTesting/Tools/PackageAndBundle/PackageManagement/Pnpm/Advanced/ciSecurity';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Workspaces,
    NodeModules,
    Perf,
    CISecurity,
  ],
};

export default Advanced;
