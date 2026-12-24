import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/toolsAndTesting/Testing/Unit/Pytest/Basics/fundamentals';
import CoreConcepts from '@/navigation/individual/modularized/toolsAndTesting/Testing/Unit/Pytest/Basics/coreConcepts';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    CoreConcepts,
  ],
};

export default Basics;
