import type { Subpage } from '@/types/navigation';

import Performance from '@/navigation/individual/modularized/toolsAndTesting/Tools/PackageAndBundle/Bundling/Babel/Advanced/performance';
import Integration from '@/navigation/individual/modularized/toolsAndTesting/Tools/PackageAndBundle/Bundling/Babel/Advanced/integration';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Performance,
    Integration,
  ],
};

export default Advanced;
