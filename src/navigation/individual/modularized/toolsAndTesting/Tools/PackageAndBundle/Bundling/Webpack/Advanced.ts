import type { Subpage } from '@/types/navigation';

import Perf from '@/navigation/individual/modularized/toolsAndTesting/Tools/PackageAndBundle/Bundling/Webpack/Advanced/perf';
import Dev from '@/navigation/individual/modularized/toolsAndTesting/Tools/PackageAndBundle/Bundling/Webpack/Advanced/dev';
import Concepts from '@/navigation/individual/modularized/toolsAndTesting/Tools/PackageAndBundle/Bundling/Webpack/Advanced/concepts';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Perf,
    Dev,
    Concepts,
  ],
};

export default Advanced;
