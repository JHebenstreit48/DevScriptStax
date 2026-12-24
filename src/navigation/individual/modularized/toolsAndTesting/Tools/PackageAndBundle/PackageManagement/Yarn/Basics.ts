import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/toolsAndTesting/Tools/PackageAndBundle/PackageManagement/Yarn/Basics/fundamentals';
import Setup from '@/navigation/individual/modularized/toolsAndTesting/Tools/PackageAndBundle/PackageManagement/Yarn/Basics/setup';
import Usage from '@/navigation/individual/modularized/toolsAndTesting/Tools/PackageAndBundle/PackageManagement/Yarn/Basics/usage';
import Workspaces from '@/navigation/individual/modularized/toolsAndTesting/Tools/PackageAndBundle/PackageManagement/Yarn/Basics/workspaces';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Setup,
    Usage,
    Workspaces,
  ],
};

export default Basics;
