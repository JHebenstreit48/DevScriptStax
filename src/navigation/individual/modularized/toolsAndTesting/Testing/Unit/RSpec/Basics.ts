import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/toolsAndTesting/Testing/Unit/RSpec/Basics/fundamentals';
import Authoring from '@/navigation/individual/modularized/toolsAndTesting/Testing/Unit/RSpec/Basics/authoring';
import Matchers from '@/navigation/individual/modularized/toolsAndTesting/Testing/Unit/RSpec/Basics/matchers';
import Doubles from '@/navigation/individual/modularized/toolsAndTesting/Testing/Unit/RSpec/Basics/doubles';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Authoring,
    Matchers,
    Doubles,
  ],
};

export default Basics;
