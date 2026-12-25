import type { Subpage } from '@/types/navigation';

import FixturesLifecycle from '@/navigation/individual/modularized/toolsAndTesting/Testing/Unit/PHPUnit/Advanced/fixturesLifecycle';
import CoverageQuality from '@/navigation/individual/modularized/toolsAndTesting/Testing/Unit/PHPUnit/Advanced/coverageQuality';
import CIDebug from '@/navigation/individual/modularized/toolsAndTesting/Testing/Unit/PHPUnit/Advanced/ciDebug';
import Frameworks from '@/navigation/individual/modularized/toolsAndTesting/Testing/Unit/PHPUnit/Advanced/frameworks';
import Patterns from '@/navigation/individual/modularized/toolsAndTesting/Testing/Unit/PHPUnit/Advanced/patterns';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    FixturesLifecycle,
    CoverageQuality,
    CIDebug,
    Frameworks,
    Patterns,
  ],
};

export default Advanced;
