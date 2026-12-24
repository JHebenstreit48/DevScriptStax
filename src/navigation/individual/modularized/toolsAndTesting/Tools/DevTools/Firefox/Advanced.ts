import type { Subpage } from '@/types/navigation';

import Performance from '@/navigation/individual/modularized/toolsAndTesting/Tools/DevTools/Firefox/Advanced/performance';
import Memory from '@/navigation/individual/modularized/toolsAndTesting/Tools/DevTools/Firefox/Advanced/memory';
import CSSAndA11y from '@/navigation/individual/modularized/toolsAndTesting/Tools/DevTools/Firefox/Advanced/cssAndA11y';
import RemoteAndAddOns from '@/navigation/individual/modularized/toolsAndTesting/Tools/DevTools/Firefox/Advanced/remoteAndAddOns';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Performance,
    Memory,
    CSSAndA11y,
    RemoteAndAddOns,
  ],
};

export default Advanced;
