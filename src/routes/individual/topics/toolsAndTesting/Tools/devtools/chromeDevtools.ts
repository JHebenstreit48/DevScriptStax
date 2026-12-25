import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/toolsAndTesting/Tools/devtools/chromeDevtools/basics';
import Advanced from '@/routes/individual/modularized/toolsAndTesting/Tools/devtools/chromeDevtools/advanced';

const ChromeDevtools: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default ChromeDevtools;
