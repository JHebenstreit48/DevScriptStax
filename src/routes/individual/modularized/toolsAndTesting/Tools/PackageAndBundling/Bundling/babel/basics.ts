import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/toolsAndTesting/Tools/PackageAndBundling/Bundling/babel/basics/fundamentals';
import Setup from '@/routes/individual/modularized/toolsAndTesting/Tools/PackageAndBundling/Bundling/babel/basics/setup';
import Core from '@/routes/individual/modularized/toolsAndTesting/Tools/PackageAndBundling/Bundling/babel/basics/core';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...Setup,
  ...Core,
];

export default Basics;
