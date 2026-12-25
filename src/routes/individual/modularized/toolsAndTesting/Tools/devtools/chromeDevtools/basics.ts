import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/toolsAndTesting/Tools/devtools/chromeDevtools/basics/fundamentals';
import Panels from '@/routes/individual/modularized/toolsAndTesting/Tools/devtools/chromeDevtools/basics/panels';
import Network from '@/routes/individual/modularized/toolsAndTesting/Tools/devtools/chromeDevtools/basics/network';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...Panels,
  ...Network,
];

export default Basics;
