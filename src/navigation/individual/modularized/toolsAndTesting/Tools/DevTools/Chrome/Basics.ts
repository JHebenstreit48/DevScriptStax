import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/toolsAndTesting/Tools/DevTools/Chrome/Basics/fundamentals';
import Panels from '@/navigation/individual/modularized/toolsAndTesting/Tools/DevTools/Chrome/Basics/panels';
import Network from '@/navigation/individual/modularized/toolsAndTesting/Tools/DevTools/Chrome/Basics/network';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Panels,
    Network,
  ],
};

export default Basics;
