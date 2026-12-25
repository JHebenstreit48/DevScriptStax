import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/toolsAndTesting/Tools/PackageAndBundling/Bundling/Webpack/Basics';
import Advanced from '@/routes/individual/modularized/toolsAndTesting/Tools/PackageAndBundling/Bundling/Webpack/Advanced';

const Webpack: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default Webpack;
