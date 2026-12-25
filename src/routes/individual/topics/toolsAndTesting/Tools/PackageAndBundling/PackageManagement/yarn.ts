import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/toolsAndTesting/Tools/PackageAndBundling/PackageManagement/Yarn/Basics';
import Advanced from '@/routes/individual/modularized/toolsAndTesting/Tools/PackageAndBundling/PackageManagement/Yarn/Advanced';

const Yarn: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default Yarn;
