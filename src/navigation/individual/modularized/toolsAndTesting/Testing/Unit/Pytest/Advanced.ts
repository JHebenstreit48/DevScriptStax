import type { Subpage } from '@/types/navigation';

import Parametrization from '@/navigation/individual/modularized/toolsAndTesting/Testing/Unit/Pytest/Advanced/parametrization';
import FixturesAndScope from '@/navigation/individual/modularized/toolsAndTesting/Testing/Unit/Pytest/Advanced/fixturesAndScope';
import IsolationAndMocking from '@/navigation/individual/modularized/toolsAndTesting/Testing/Unit/Pytest/Advanced/isolationAndMocking';
import DiscoveryAndOrganization from '@/navigation/individual/modularized/toolsAndTesting/Testing/Unit/Pytest/Advanced/discoveryAndOrganization';
import PerformanceAndParallel from '@/navigation/individual/modularized/toolsAndTesting/Testing/Unit/Pytest/Advanced/performanceAndParallel';
import CoverageAndQuality from '@/navigation/individual/modularized/toolsAndTesting/Testing/Unit/Pytest/Advanced/coverageAndQuality';
import CIAndConfig from '@/navigation/individual/modularized/toolsAndTesting/Testing/Unit/Pytest/Advanced/ciAndConfig';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    Parametrization,
    FixturesAndScope,
    IsolationAndMocking,
    DiscoveryAndOrganization,
    PerformanceAndParallel,
    CoverageAndQuality,
    CIAndConfig,
  ],
};

export default Advanced;
