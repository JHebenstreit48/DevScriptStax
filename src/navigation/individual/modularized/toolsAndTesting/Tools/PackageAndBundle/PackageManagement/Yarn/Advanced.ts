import type { Subpage } from '@/types/navigation';

import Workspaces from '@/navigation/individual/modularized/toolsAndTesting/Tools/PackageAndBundle/PackageManagement/Yarn/Advanced/workspaces';
import PnP from '@/navigation/individual/modularized/toolsAndTesting/Tools/PackageAndBundle/PackageManagement/Yarn/Advanced/pnp';
import Perf from '@/navigation/individual/modularized/toolsAndTesting/Tools/PackageAndBundle/PackageManagement/Yarn/Advanced/perf';
import CISecurity from '@/navigation/individual/modularized/toolsAndTesting/Tools/PackageAndBundle/PackageManagement/Yarn/Advanced/ciSecurity';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Workspaces,
    PnP,
    Perf,
    CISecurity,
  ],
};

export default Advanced;
