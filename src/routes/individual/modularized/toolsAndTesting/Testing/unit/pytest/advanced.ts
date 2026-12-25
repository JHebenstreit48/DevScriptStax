import { RouteObject } from 'react-router-dom';

import Parametrization from '@/routes/individual/modularized/toolsAndTesting/Testing/unit/pytest/advanced/parametrization';
import FixturesAndScope from '@/routes/individual/modularized/toolsAndTesting/Testing/unit/pytest/advanced/fixturesAndScope';
import IsolationAndMocking from '@/routes/individual/modularized/toolsAndTesting/Testing/unit/pytest/advanced/isolationAndMocking';
import DiscoveryAndOrganization from '@/routes/individual/modularized/toolsAndTesting/Testing/unit/pytest/advanced/discoveryAndOrganization';
import PerformanceAndParallel from '@/routes/individual/modularized/toolsAndTesting/Testing/unit/pytest/advanced/performanceAndParallel';
import CoverageAndQuality from '@/routes/individual/modularized/toolsAndTesting/Testing/unit/pytest/advanced/coverageAndQuality';
import CiAndConfig from '@/routes/individual/modularized/toolsAndTesting/Testing/unit/pytest/advanced/ciAndConfig';

const Advanced: RouteObject[] = [
  ...Parametrization,
  ...FixturesAndScope,
  ...IsolationAndMocking,
  ...DiscoveryAndOrganization,
  ...PerformanceAndParallel,
  ...CoverageAndQuality,
  ...CiAndConfig,
];

export default Advanced;
