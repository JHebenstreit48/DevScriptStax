import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/toolsAndTesting/Testing/Framework/mocha/basics';
import Advanced from '@/routes/individual/modularized/toolsAndTesting/Testing/Framework/mocha/advanced';

const Mocha: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default Mocha;
