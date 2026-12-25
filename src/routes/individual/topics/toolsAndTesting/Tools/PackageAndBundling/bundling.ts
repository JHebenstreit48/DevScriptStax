import { RouteObject } from 'react-router-dom';

import Webpack from '@/routes/individual/topics/toolsAndTesting/Tools/PackageAndBundling/Bundling/webpack';
import Babel from '@/routes/individual/topics/toolsAndTesting/Tools/PackageAndBundling/Bundling/babel';

const Bundling: RouteObject[] = [
  ...Webpack,
  ...Babel,
];

export default Bundling;
