import type { Subpage } from '@/types/navigation';

import StabilityAndData from '@/navigation/individual/modularized/Languages/JavaScript/Testing/Advanced/StabilityAndData';
import Environment from '@/navigation/individual/modularized/Languages/JavaScript/Testing/Advanced/Environment';
import CoverageAndQuality from '@/navigation/individual/modularized/Languages/JavaScript/Testing/Advanced/CoverageAndQuality';
import Runners from '@/navigation/individual/modularized/Languages/JavaScript/Testing/Advanced/Runners';
import CIAndDebug from '@/navigation/individual/modularized/Languages/JavaScript/Testing/Advanced/CIAndDebug';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    StabilityAndData,
    Environment,
    CoverageAndQuality,
    Runners,
    CIAndDebug,
  ],
};

export default Advanced;
