import { RouteObject } from 'react-router-dom';

import SnapshotsPatterns from '@/routes/individual/modularized/toolsAndTesting/Testing/Framework/jest/advanced/snapshotsPatterns';
import CoveragePerf from '@/routes/individual/modularized/toolsAndTesting/Testing/Framework/jest/advanced/coveragePerf';
import CiDebug from '@/routes/individual/modularized/toolsAndTesting/Testing/Framework/jest/advanced/ciDebug';
import Frameworks from '@/routes/individual/modularized/toolsAndTesting/Testing/Framework/jest/advanced/frameworks';
import ModulesTransforms from '@/routes/individual/modularized/toolsAndTesting/Testing/Framework/jest/advanced/modulesTransforms';

const Advanced: RouteObject[] = [
  ...SnapshotsPatterns,
  ...CoveragePerf,
  ...CiDebug,
  ...Frameworks,
  ...ModulesTransforms,
];

export default Advanced;
