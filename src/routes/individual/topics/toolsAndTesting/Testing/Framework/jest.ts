import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/toolsAndTesting/Testing/Framework/jest/basics';
import Advanced from '@/routes/individual/modularized/toolsAndTesting/Testing/Framework/jest/advanced';

const Jest: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default Jest;
