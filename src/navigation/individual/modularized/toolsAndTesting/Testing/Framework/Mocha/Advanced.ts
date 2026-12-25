import type { Subpage } from '@/types/navigation';

import CoveragePerf from '@/navigation/individual/modularized/toolsAndTesting/Testing/Framework/Mocha/Advanced/coveragePerf';
import CIDebug from '@/navigation/individual/modularized/toolsAndTesting/Testing/Framework/Mocha/Advanced/ciDebug';
import FrameworkIntegrations from '@/navigation/individual/modularized/toolsAndTesting/Testing/Framework/Mocha/Advanced/frameworkIntegrations';
import Node from '@/navigation/individual/modularized/toolsAndTesting/Testing/Framework/Mocha/Advanced/node';
import ReportersPatterns from '@/navigation/individual/modularized/toolsAndTesting/Testing/Framework/Mocha/Advanced/reportersPatterns';

const Advanced: Subpage = {
  name: 'Advanced',
  subpages: [
    CoveragePerf,
    CIDebug,
    FrameworkIntegrations,
    Node,
    ReportersPatterns,
  ],
};

export default Advanced;
