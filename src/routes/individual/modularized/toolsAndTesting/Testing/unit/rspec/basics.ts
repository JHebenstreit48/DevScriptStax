import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/toolsAndTesting/Testing/unit/rspec/basics/fundamentals';
import Authoring from '@/routes/individual/modularized/toolsAndTesting/Testing/unit/rspec/basics/authoring';
import Matchers from '@/routes/individual/modularized/toolsAndTesting/Testing/unit/rspec/basics/matchers';
import Doubles from '@/routes/individual/modularized/toolsAndTesting/Testing/unit/rspec/basics/doubles';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...Authoring,
  ...Matchers,
  ...Doubles,
];

export default Basics;
