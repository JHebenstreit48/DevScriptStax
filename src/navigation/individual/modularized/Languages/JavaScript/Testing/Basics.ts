import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/Languages/JavaScript/Testing/Basics/Fundamentals';
import Authoring from '@/navigation/individual/modularized/Languages/JavaScript/Testing/Basics/Authoring';
import DoublesAndIsolation from '@/navigation/individual/modularized/Languages/JavaScript/Testing/Basics/DoublesAndIsolation';
import AsyncAndTimers from '@/navigation/individual/modularized/Languages/JavaScript/Testing/Basics/AsyncAndTimers';
import ModulesAndState from '@/navigation/individual/modularized/Languages/JavaScript/Testing/Basics/ModulesAndState';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Authoring,
    DoublesAndIsolation,
    AsyncAndTimers,
    ModulesAndState,
  ],
};

export default Basics;
