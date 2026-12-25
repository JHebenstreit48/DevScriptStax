import { RouteObject } from 'react-router-dom';

import Performance from '@/routes/individual/modularized/toolsAndTesting/Tools/devtools/chromeDevtools/advanced/performance';
import Memory from '@/routes/individual/modularized/toolsAndTesting/Tools/devtools/chromeDevtools/advanced/memory';
import CoverageAndAudits from '@/routes/individual/modularized/toolsAndTesting/Tools/devtools/chromeDevtools/advanced/coverageAndAudits';
import DebugWorkflow from '@/routes/individual/modularized/toolsAndTesting/Tools/devtools/chromeDevtools/advanced/debugWorkflow';

const Advanced: RouteObject[] = [
  ...Performance,
  ...Memory,
  ...CoverageAndAudits,
  ...DebugWorkflow,
];

export default Advanced;
