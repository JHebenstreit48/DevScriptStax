import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/toolsAndTesting/Testing/unit/rspec/basics';
import Advanced from '@/routes/individual/modularized/toolsAndTesting/Testing/unit/rspec/advanced';

const Rspec: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default Rspec;
