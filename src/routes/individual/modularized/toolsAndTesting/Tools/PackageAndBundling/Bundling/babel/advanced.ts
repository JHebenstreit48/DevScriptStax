import { RouteObject } from 'react-router-dom';

import Performance from '@/routes/individual/modularized/toolsAndTesting/Tools/PackageAndBundling/Bundling/babel/advanced/performance';
import Integration from '@/routes/individual/modularized/toolsAndTesting/Tools/PackageAndBundling/Bundling/babel/advanced/integration';

const Advanced: RouteObject[] = [
  ...Performance,
  ...Integration,
];

export default Advanced;
