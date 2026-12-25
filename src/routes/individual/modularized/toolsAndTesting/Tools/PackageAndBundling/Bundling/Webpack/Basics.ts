import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/toolsAndTesting/Tools/PackageAndBundling/Bundling/Webpack/Basics/Fundamentals';
import Setup from '@/routes/individual/modularized/toolsAndTesting/Tools/PackageAndBundling/Bundling/Webpack/Basics/Setup';
import CoreBuild from '@/routes/individual/modularized/toolsAndTesting/Tools/PackageAndBundling/Bundling/Webpack/Basics/CoreBuild';
import Plugins from '@/routes/individual/modularized/toolsAndTesting/Tools/PackageAndBundling/Bundling/Webpack/Basics/Plugins';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...Setup,
  ...CoreBuild,
  ...Plugins,
];

export default Basics;
