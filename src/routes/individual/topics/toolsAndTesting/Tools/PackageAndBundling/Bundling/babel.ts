import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/toolsAndTesting/Tools/PackageAndBundling/Bundling/babel/basics';
import Advanced from '@/routes/individual/modularized/toolsAndTesting/Tools/PackageAndBundling/Bundling/babel/advanced';

const Babel: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default Babel;
