import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/toolsAndTesting/Tools/PackageAndBundle/Bundling/Vite/Basics/fundamentals';
import DevServer from '@/navigation/individual/modularized/toolsAndTesting/Tools/PackageAndBundle/Bundling/Vite/Basics/devServer';
import ConfigBasics from '@/navigation/individual/modularized/toolsAndTesting/Tools/PackageAndBundle/Bundling/Vite/Basics/configBasics';
import AssetsAndCSS from '@/navigation/individual/modularized/toolsAndTesting/Tools/PackageAndBundle/Bundling/Vite/Basics/assetsAndCSS';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    DevServer,
    ConfigBasics,
    AssetsAndCSS,
  ],
};

export default Basics;
