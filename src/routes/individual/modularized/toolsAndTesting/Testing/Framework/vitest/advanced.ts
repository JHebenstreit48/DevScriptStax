import { RouteObject } from 'react-router-dom';

import CoverageSnapshots from '@/routes/individual/modularized/toolsAndTesting/Testing/Framework/vitest/advanced/coverageSnapshots';
import ViteModules from '@/routes/individual/modularized/toolsAndTesting/Testing/Framework/vitest/advanced/viteModules';
import WatchPerf from '@/routes/individual/modularized/toolsAndTesting/Testing/Framework/vitest/advanced/watchPerf';
import CiDebug from '@/routes/individual/modularized/toolsAndTesting/Testing/Framework/vitest/advanced/ciDebug';
import FrameworkIntegrations from '@/routes/individual/modularized/toolsAndTesting/Testing/Framework/vitest/advanced/frameworkIntegrations';

const Advanced: RouteObject[] = [
  ...CoverageSnapshots,
  ...ViteModules,
  ...WatchPerf,
  ...CiDebug,
  ...FrameworkIntegrations,
];

export default Advanced;
