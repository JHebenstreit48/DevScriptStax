import { RouteObject } from 'react-router-dom';

import Fundamentals from '@/routes/individual/modularized/toolsAndTesting/Testing/unit/pytest/basics/fundamentals';
import CoreConcepts from '@/routes/individual/modularized/toolsAndTesting/Testing/unit/pytest/basics/coreConcepts';

const Basics: RouteObject[] = [
  ...Fundamentals,
  ...CoreConcepts,
];

export default Basics;
