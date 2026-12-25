import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/toolsAndTesting/Testing/unit/phpunit/basics/fundamentals';
import Authoring from '@/routes/individual/modularized/toolsAndTesting/Testing/unit/phpunit/basics/authoring';
import Doubles from '@/routes/individual/modularized/toolsAndTesting/Testing/unit/phpunit/basics/doubles';
import EdgeCases from '@/routes/individual/modularized/toolsAndTesting/Testing/unit/phpunit/basics/edgeCases';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...Authoring,
  ...Doubles,
  ...EdgeCases,
];

export default Basics;
