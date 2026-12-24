import type { Subpage } from '@/types/navigation';

import Types from '@/navigation/individual/modularized/Languages/TypeScript/Advanced/types';
import Generics from '@/navigation/individual/modularized/Languages/TypeScript/Advanced/generics';
import BestPractices from '@/navigation/individual/modularized/Languages/TypeScript/Advanced/bestPractices';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Types,
    Generics,
    BestPractices,
  ],
};

export default Advanced;
