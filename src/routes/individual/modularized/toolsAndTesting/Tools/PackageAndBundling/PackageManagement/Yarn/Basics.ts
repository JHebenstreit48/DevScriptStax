import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/toolsAndTesting/Tools/PackageAndBundling/PackageManagement/Yarn/Basics/Fundamentals';
import Setup from '@/routes/individual/modularized/toolsAndTesting/Tools/PackageAndBundling/PackageManagement/Yarn/Basics/Setup';
import UsageAndScripts from '@/routes/individual/modularized/toolsAndTesting/Tools/PackageAndBundling/PackageManagement/Yarn/Basics/UsageAndScripts';
import Workspaces from '@/routes/individual/modularized/toolsAndTesting/Tools/PackageAndBundling/PackageManagement/Yarn/Basics/Workspaces';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...Setup,
  ...UsageAndScripts,
  ...Workspaces,
];

export default Basics;
