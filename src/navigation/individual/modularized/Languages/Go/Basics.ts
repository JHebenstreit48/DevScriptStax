import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/Languages/Go/Basics/fundamentals';
import CoreConcepts from '@/navigation/individual/modularized/Languages/Go/Basics/coreConcepts';
import Collections from '@/navigation/individual/modularized/Languages/Go/Basics/collections';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    CoreConcepts,
    Collections,
  ],
};

export default Basics;
