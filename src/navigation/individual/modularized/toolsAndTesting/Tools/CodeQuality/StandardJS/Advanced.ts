import type { Subpage } from '@/types/navigation';

import Customization from '@/navigation/individual/modularized/toolsAndTesting/Tools/CodeQuality/StandardJS/Advanced/customization';
import Performance from '@/navigation/individual/modularized/toolsAndTesting/Tools/CodeQuality/StandardJS/Advanced/performance';
import CIHooks from '@/navigation/individual/modularized/toolsAndTesting/Tools/CodeQuality/StandardJS/Advanced/ciHooks';
import Interoperability from '@/navigation/individual/modularized/toolsAndTesting/Tools/CodeQuality/StandardJS/Advanced/interoperability';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Customization,
    Performance,
    CIHooks,
    Interoperability,
  ],
};

export default Advanced;
