import { RouteObject } from 'react-router-dom';

import PerfAndCodeSplit from '@/routes/individual/modularized/toolsAndTesting/Tools/PackageAndBundling/Bundling/Webpack/Advanced/PerfAndCodeSplit';
import DevAndDX from '@/routes/individual/modularized/toolsAndTesting/Tools/PackageAndBundling/Bundling/Webpack/Advanced/DevAndDX';
import AdvancedConcepts from '@/routes/individual/modularized/toolsAndTesting/Tools/PackageAndBundling/Bundling/Webpack/Advanced/AdvancedConcepts';

const Advanced: RouteObject[] = [
  ...PerfAndCodeSplit,
  ...DevAndDX,
  ...AdvancedConcepts,
];

export default Advanced;
