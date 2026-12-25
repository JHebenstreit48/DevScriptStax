import type { Subpage } from '@/types/navigation';

import Customization from '@/navigation/individual/modularized/toolsAndTesting/Tools/CodeQuality/TSLint/Advanced/customization';
import Performance from '@/navigation/individual/modularized/toolsAndTesting/Tools/CodeQuality/TSLint/Advanced/performance';
import CIMonorepos from '@/navigation/individual/modularized/toolsAndTesting/Tools/CodeQuality/TSLint/Advanced/ciMonorepos';
import Migration from '@/navigation/individual/modularized/toolsAndTesting/Tools/CodeQuality/TSLint/Advanced/migration';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Customization,
    Performance,
    CIMonorepos,
    Migration,
  ],
};

export default Advanced;
