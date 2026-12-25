import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/toolsAndTesting/Testing/Unit/PHPUnit/Basics/fundamentals';
import Authoring from '@/navigation/individual/modularized/toolsAndTesting/Testing/Unit/PHPUnit/Basics/authoring';
import Doubles from '@/navigation/individual/modularized/toolsAndTesting/Testing/Unit/PHPUnit/Basics/doubles';
import EdgeCases from '@/navigation/individual/modularized/toolsAndTesting/Testing/Unit/PHPUnit/Basics/edgeCases';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Authoring,
    Doubles,
    EdgeCases,
  ],
};

export default Basics;
