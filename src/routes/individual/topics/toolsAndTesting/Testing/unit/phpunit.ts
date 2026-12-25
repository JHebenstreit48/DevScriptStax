import { RouteObject } from 'react-router-dom';

import Basics from '@/routes/individual/modularized/toolsAndTesting/Testing/unit/phpunit/basics';
import Advanced from '@/routes/individual/modularized/toolsAndTesting/Testing/unit/phpunit/advanced';

const Phpunit: RouteObject[] = [
  ...Basics,
  ...Advanced,
];

export default Phpunit;
