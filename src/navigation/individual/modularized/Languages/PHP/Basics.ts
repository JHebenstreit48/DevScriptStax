import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/Languages/PHP/Basics/fundamentals';
import ControlFlow from '@/navigation/individual/modularized/Languages/PHP/Basics/controlFlow';
import Data from '@/navigation/individual/modularized/Languages/PHP/Basics/data';
import Functions from '@/navigation/individual/modularized/Languages/PHP/Basics/functions';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    ControlFlow,
    Data,
    Functions,
  ],
};

export default Basics;
