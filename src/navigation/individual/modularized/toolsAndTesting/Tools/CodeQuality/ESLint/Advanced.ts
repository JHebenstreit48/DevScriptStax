import type { Subpage } from '@/types/navigation';

import Customization from '@/navigation/individual/modularized/toolsAndTesting/Tools/CodeQuality/ESLint/Advanced/customization';
import Performance from '@/navigation/individual/modularized/toolsAndTesting/Tools/CodeQuality/ESLint/Advanced/performance';
import CIAutomation from '@/navigation/individual/modularized/toolsAndTesting/Tools/CodeQuality/ESLint/Advanced/ciAutomation';
import QualitySecurity from '@/navigation/individual/modularized/toolsAndTesting/Tools/CodeQuality/ESLint/Advanced/qualitySecurity';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Customization,
    Performance,
    CIAutomation,
    QualitySecurity,
  ],
};

export default Advanced;
