import { RouteObject } from 'react-router-dom';

import Workspaces from '@/routes/individual/modularized/toolsAndTesting/Tools/PackageAndBundling/PackageManagement/Pnpm/Advanced/Workspaces';
import NodeModulesLayout from '@/routes/individual/modularized/toolsAndTesting/Tools/PackageAndBundling/PackageManagement/Pnpm/Advanced/NodeModulesLayout';
import PerfAndDedup from '@/routes/individual/modularized/toolsAndTesting/Tools/PackageAndBundling/PackageManagement/Pnpm/Advanced/PerfAndDedup';
import CIAndSecurity from '@/routes/individual/modularized/toolsAndTesting/Tools/PackageAndBundling/PackageManagement/Pnpm/Advanced/CIAndSecurity';

const Advanced: RouteObject[] = [
  ...Workspaces,
  ...NodeModulesLayout,
  ...PerfAndDedup,
  ...CIAndSecurity,
];

export default Advanced;
