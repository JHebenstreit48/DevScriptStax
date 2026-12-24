import type { Subpage } from '@/types/navigation';

import Generics from '@/navigation/individual/modularized/Languages/Dart/Advanced/generics';
import Async from '@/navigation/individual/modularized/Languages/Dart/Advanced/async';
import Isolates from '@/navigation/individual/modularized/Languages/Dart/Advanced/isolates';
import Interop from '@/navigation/individual/modularized/Languages/Dart/Advanced/interop';
import MetaAnno from '@/navigation/individual/modularized/Languages/Dart/Advanced/metaAnno';
import Performance from '@/navigation/individual/modularized/Languages/Dart/Advanced/performance';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Generics,
    Async,
    Isolates,
    Interop,
    MetaAnno,
    Performance,
  ],
};

export default Advanced;
