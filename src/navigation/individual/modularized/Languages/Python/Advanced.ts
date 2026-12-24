import type { Subpage } from '@/types/navigation';

import DataModel from '@/navigation/individual/modularized/Languages/Python/Advanced/dataModel';
import Typing from '@/navigation/individual/modularized/Languages/Python/Advanced/typing';
import Concurrency from '@/navigation/individual/modularized/Languages/Python/Advanced/concurrency';
import WebAndAPIs from '@/navigation/individual/modularized/Languages/Python/Advanced/webAndAPIs';
import Performance from '@/navigation/individual/modularized/Languages/Python/Advanced/performance';
import Metaprogramming from '@/navigation/individual/modularized/Languages/Python/Advanced/metaprogramming';
import Packaging from '@/navigation/individual/modularized/Languages/Python/Advanced/packaging';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    DataModel,
    Typing,
    Concurrency,
    WebAndAPIs,
    Performance,
    Metaprogramming,
    Packaging,
  ],
};

export default Advanced;
