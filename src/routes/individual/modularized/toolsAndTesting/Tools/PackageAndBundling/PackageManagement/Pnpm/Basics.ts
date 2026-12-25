import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/toolsAndTesting/Tools/PackageAndBundling/PackageManagement/Pnpm/Basics/Fundamentals';
import Setup from '@/routes/individual/modularized/toolsAndTesting/Tools/PackageAndBundling/PackageManagement/Pnpm/Basics/Setup';
import UsageAndScripts from '@/routes/individual/modularized/toolsAndTesting/Tools/PackageAndBundling/PackageManagement/Pnpm/Basics/UsageAndScripts';
import StoreBasics from '@/routes/individual/modularized/toolsAndTesting/Tools/PackageAndBundling/PackageManagement/Pnpm/Basics/StoreBasics';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...Setup,
  ...UsageAndScripts,
  ...StoreBasics,
];

export default Basics;
