import type { Subpage } from '@/types/navigation';

import SnapshotsPatterns from '@/navigation/individual/modularized/toolsAndTesting/Testing/Framework/Jest/Advanced/snapshotsPatterns';
import CoveragePerf from '@/navigation/individual/modularized/toolsAndTesting/Testing/Framework/Jest/Advanced/coveragePerf';
import CIDebug from '@/navigation/individual/modularized/toolsAndTesting/Testing/Framework/Jest/Advanced/ciDebug';
import Frameworks from '@/navigation/individual/modularized/toolsAndTesting/Testing/Framework/Jest/Advanced/frameworks';
import ModulesTransforms from '@/navigation/individual/modularized/toolsAndTesting/Testing/Framework/Jest/Advanced/modulesTransforms';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    SnapshotsPatterns,
    CoveragePerf,
    CIDebug,
    Frameworks,
    ModulesTransforms,
  ],
};

export default Advanced;
