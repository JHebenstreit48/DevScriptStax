import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/toolsAndTesting/Tools/PackageAndBundle/Bundling/Babel/Basics/fundamentals';
import Setup from '@/navigation/individual/modularized/toolsAndTesting/Tools/PackageAndBundle/Bundling/Babel/Basics/setup';
import Core from '@/navigation/individual/modularized/toolsAndTesting/Tools/PackageAndBundle/Bundling/Babel/Basics/core';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Setup,
    Core,
  ],
};

export default Basics;
