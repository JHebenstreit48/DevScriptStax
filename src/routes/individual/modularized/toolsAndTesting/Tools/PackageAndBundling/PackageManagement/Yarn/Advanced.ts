import { RouteObject } from 'react-router-dom';

import WorkspacesDeepDive from '@/routes/individual/modularized/toolsAndTesting/Tools/PackageAndBundling/PackageManagement/Yarn/Advanced/WorkspacesDeepDive';
import PlugnPlay from '@/routes/individual/modularized/toolsAndTesting/Tools/PackageAndBundling/PackageManagement/Yarn/Advanced/PlugnPlay';
import PerfAndCache from '@/routes/individual/modularized/toolsAndTesting/Tools/PackageAndBundling/PackageManagement/Yarn/Advanced/PerfAndCache';
import CIAndSecurity from '@/routes/individual/modularized/toolsAndTesting/Tools/PackageAndBundling/PackageManagement/Yarn/Advanced/CIAndSecurity';

const Advanced: RouteObject[] = [
  ...WorkspacesDeepDive,
  ...PlugnPlay,
  ...PerfAndCache,
  ...CIAndSecurity,
];

export default Advanced;
