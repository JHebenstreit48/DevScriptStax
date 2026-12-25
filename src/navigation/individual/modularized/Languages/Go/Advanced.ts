import type { Subpage } from '@/types/navigation';

import Errors from '@/navigation/individual/modularized/Languages/Go/Advanced/errors';
import Modules from '@/navigation/individual/modularized/Languages/Go/Advanced/modules';
import Concurrency from '@/navigation/individual/modularized/Languages/Go/Advanced/concurrency';
import Performance from '@/navigation/individual/modularized/Languages/Go/Advanced/performance';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Errors,
    Modules,
    Concurrency,
    Performance,
  ],
};

export default Advanced;
