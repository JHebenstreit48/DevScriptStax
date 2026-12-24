import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/toolsAndTesting/Tools/PackageAndBundle/Bundling/Webpack/Basics/fundamentals';
import Setup from '@/navigation/individual/modularized/toolsAndTesting/Tools/PackageAndBundle/Bundling/Webpack/Basics/setup';
import Core from '@/navigation/individual/modularized/toolsAndTesting/Tools/PackageAndBundle/Bundling/Webpack/Basics/core';
import Plugins from '@/navigation/individual/modularized/toolsAndTesting/Tools/PackageAndBundle/Bundling/Webpack/Basics/plugins';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Setup,
    Core,
    Plugins,
  ],
};

export default Basics;
