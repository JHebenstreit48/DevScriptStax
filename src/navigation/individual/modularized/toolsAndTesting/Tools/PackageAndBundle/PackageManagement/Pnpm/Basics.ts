import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/toolsAndTesting/Tools/PackageAndBundle/PackageManagement/Pnpm/Basics/fundamentals';
import Setup from '@/navigation/individual/modularized/toolsAndTesting/Tools/PackageAndBundle/PackageManagement/Pnpm/Basics/setup';
import Usage from '@/navigation/individual/modularized/toolsAndTesting/Tools/PackageAndBundle/PackageManagement/Pnpm/Basics/usage';
import Store from '@/navigation/individual/modularized/toolsAndTesting/Tools/PackageAndBundle/PackageManagement/Pnpm/Basics/store';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Setup,
    Usage,
    Store,
  ],
};

export default Basics;
