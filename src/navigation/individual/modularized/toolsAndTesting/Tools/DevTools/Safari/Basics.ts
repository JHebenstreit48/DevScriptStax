import type { Subpage } from '@/types/navigation';

import Fundamentals from '@/navigation/individual/modularized/toolsAndTesting/Tools/DevTools/Safari/Basics/fundamentals';
import Panels from '@/navigation/individual/modularized/toolsAndTesting/Tools/DevTools/Safari/Basics/panels';
import Network from '@/navigation/individual/modularized/toolsAndTesting/Tools/DevTools/Safari/Basics/network';
import RemoteIOS from '@/navigation/individual/modularized/toolsAndTesting/Tools/DevTools/Safari/Basics/remoteIOS';

const Basics: Subpage = {
  name: 'Basics',
  subpages: [
    Fundamentals,
    Panels,
    Network,
    RemoteIOS,
  ],
};

export default Basics;
