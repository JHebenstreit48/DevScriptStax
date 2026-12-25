import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/toolsAndTesting/Tools/PackageAndBundling/PackageManagement/Pnpm/Basics';
import Advanced from '@/routes/individual/modularized/toolsAndTesting/Tools/PackageAndBundling/PackageManagement/Pnpm/Advanced';

const Pnpm: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default Pnpm;
