import type { Subpage } from '@/types/navigation';

import Language from '@/navigation/individual/modularized/Languages/Ruby/Advanced/language';
import Concurrency from '@/navigation/individual/modularized/Languages/Ruby/Advanced/concurrency';
import PerfTooling from '@/navigation/individual/modularized/Languages/Ruby/Advanced/perfTooling';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Language,
    Concurrency,
    PerfTooling,
  ],
};

export default Advanced;
