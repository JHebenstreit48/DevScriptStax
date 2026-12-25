import { RouteObject } from 'react-router-dom';

import FixturesLifecycle from '@/routes/individual/modularized/toolsAndTesting/Testing/unit/phpunit/advanced/fixturesLifecycle';
import CoverageQuality from '@/routes/individual/modularized/toolsAndTesting/Testing/unit/phpunit/advanced/coverageQuality';
import CiDebug from '@/routes/individual/modularized/toolsAndTesting/Testing/unit/phpunit/advanced/ciDebug';
import Frameworks from '@/routes/individual/modularized/toolsAndTesting/Testing/unit/phpunit/advanced/frameworks';
import Patterns from '@/routes/individual/modularized/toolsAndTesting/Testing/unit/phpunit/advanced/patterns';

const Advanced: RouteObject[] = [
  ...FixturesLifecycle,
  ...CoverageQuality,
  ...CiDebug,
  ...Frameworks,
  ...Patterns,
];

export default Advanced;
