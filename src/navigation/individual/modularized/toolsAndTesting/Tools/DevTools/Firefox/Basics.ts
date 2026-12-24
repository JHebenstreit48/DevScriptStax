import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/toolsAndTesting/Tools/DevTools/Firefox/Basics/fundamentals';
import Panels from '@/navigation/individual/modularized/toolsAndTesting/Tools/DevTools/Firefox/Basics/panels';
import Network from '@/navigation/individual/modularized/toolsAndTesting/Tools/DevTools/Firefox/Basics/network';
import LayoutTools from '@/navigation/individual/modularized/toolsAndTesting/Tools/DevTools/Firefox/Basics/layoutTools';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Panels,
    Network,
    LayoutTools,
  ],
};

export default Basics;
