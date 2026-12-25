import { RouteObject } from 'react-router-dom';

import CoveragePerf from '@/routes/individual/modularized/toolsAndTesting/Testing/Framework/mocha/advanced/coveragePerf';
import CiDebug from '@/routes/individual/modularized/toolsAndTesting/Testing/Framework/mocha/advanced/ciDebug';
import FrameworkIntegrations from '@/routes/individual/modularized/toolsAndTesting/Testing/Framework/mocha/advanced/frameworkIntegrations';
import Node from '@/routes/individual/modularized/toolsAndTesting/Testing/Framework/mocha/advanced/node';
import ReportersPatterns from '@/routes/individual/modularized/toolsAndTesting/Testing/Framework/mocha/advanced/reportersPatterns';

const Advanced: RouteObject[] = [
  ...CoveragePerf,
  ...CiDebug,
  ...FrameworkIntegrations,
  ...Node,
  ...ReportersPatterns,
];

export default Advanced;
