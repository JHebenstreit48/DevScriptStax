import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/toolsAndTesting/Testing/unit/pytest/basics';
import Advanced from '@/routes/individual/modularized/toolsAndTesting/Testing/unit/pytest/advanced';

const Pytest: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default Pytest;
